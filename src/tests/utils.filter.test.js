import { describe, expect, test } from 'vitest'
import { applyFilters } from "../utils/filters"

const todos = [
        {
            id: 0, 
            text: "Walk the dog", 
            completed: true, 
            favorited: false
        }, 
        {
            id: 1, 
            text: "Call grandma", 
            completed: true, 
            favorited: true
        }, 
        {
            id: 2, 
            text: "Fold laundry", 
            completed: false, 
            favorited: false
        }, 
        {
            id: 3, 
            text: "Check emails", 
            completed: true, 
            favorited: false
        }, 
        {
            id: 4, 
            text: "Buy birthday present", 
            completed: false, 
            favorited: false
        }, 
        {
            id: 5, 
            text: "Study for exam", 
            completed: false, 
            favorited: true
        }
    ]

describe("Filter for all todos with: ", () => {
    test("all filter options checked", () => {
        const filters = {
            isCompleted: true, 
            notCompleted: true,
            isFavorited: true, 
            notFavorited: true
        }
        expect(applyFilters(todos, filters).length).toBe(6)
    })
    test("all filter options unchecked", () => {
        const filters = {
            isCompleted: false, 
            notCompleted: false,
            isFavorited: false, 
            notFavorited: false
        }
        expect(applyFilters(todos, filters).length).toBe(6)
    })
})

describe("Filter todos leaving complete/not completed checked and: ", () => {
    test("checking only favorite", () => {
        const filters = {
            isCompleted: true, 
            notCompleted: true,
            isFavorited: true, 
            notFavorited: false
        }
        expect(applyFilters(todos, filters).length).toBe(2)
    })

    test("checking only not favorite", () => {
        const filters = {
            isCompleted: true, 
            notCompleted: true,
            isFavorited: false, 
            notFavorited: true
        }
        expect(applyFilters(todos, filters).length).toBe(4)
    })
})

describe("Filter todos with different combinations of filters: ", () => {
    test("favorite and not complete only checked", () => {
        const filters = {
            isCompleted: false, 
            notCompleted: true,
            isFavorited: true, 
            notFavorited: false
        }
        expect(applyFilters(todos, filters).length).toBe(1)
    })
    test("favorite and complete only checked", () => {
        const filters = {
            isCompleted: true, 
            notCompleted: false,
            isFavorited: true, 
            notFavorited: false
        }
        expect(applyFilters(todos, filters).length).toBe(1)
    })
    test("not favorite and not complete only checked", () => {
        const filters = {
            isCompleted: false, 
            notCompleted: true,
            isFavorited: false, 
            notFavorited: true
        }
        expect(applyFilters(todos, filters).length).toBe(2)
    })
    test("not favorite and complete only checked", () => {
        const filters = {
            isCompleted: true, 
            notCompleted: false,
            isFavorited: false, 
            notFavorited: true
        }
        expect(applyFilters(todos, filters).length).toBe(2)
    })
})