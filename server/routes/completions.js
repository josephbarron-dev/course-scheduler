const express = require('express')
const pool = require('../util/database')
const { getCoursesWithPrereqs, replaceCompletions } = require('../util/courseData')
const authenticateToken = require('../util/authenticateToken')

const router = express.Router()

// Every completed course must have all of its prerequisites in the completed array.
const isValidCompletionSet = (courses, completed) => {
    return completed.every(id => {
        const course = courses.find(c => c.id === id)
        return course && course.prerequisites.every(p => completed.includes(p))
    })
}

async function getCompletedIds(userId) {
    const [rows] = await pool.query(
        'SELECT course_id FROM completions WHERE user_id = ? ORDER BY course_id',
        [userId]
    )
    return rows.map(r => r.course_id)
}

// GET /api/completions  (the logged in student's own list)
router.get('/completions', authenticateToken, async (req, res) => {
    const userId = req.user.id
    try {
        res.json(await getCompletedIds(userId))
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// PUT /api/completions
router.put('/completions', authenticateToken, async (req, res) => {
    const userId = req.user.id
    const completed = req.body
    if (!Array.isArray(completed) || !completed.every(Number.isInteger)) {
        return res.status(400).json({ error: 'Body must be an array of course ids' })
    }
    const uniqueIds = [...new Set(completed)]

    try {
        // Never trust the client: check prerequisites before saving anything
        const courses = await getCoursesWithPrereqs(pool)
        if (!isValidCompletionSet(courses, uniqueIds)) {
            return res.status(400).json({
                error: 'Invalid completions: every completed course must exist and have all of its prerequisites completed',
            })
        }

        await replaceCompletions(pool, userId, uniqueIds)
        res.json(await getCompletedIds(userId))
    } catch (err) {
        // A token for a user that was deleted (the users table got re-seeded)
        if (err.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(401).json({ error: 'That user no longer exists, please log in again' })
        }
        res.status(500).json({ error: err.message })
    }
})

module.exports = router
