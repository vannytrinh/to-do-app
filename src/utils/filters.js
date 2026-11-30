export const FILTER_SCHEMA = [
  {
    sectionKey: "completed",
    filterOptions: [{ key: "isCompleted", label: "Completed", matches: (todo) => Boolean(todo.completed) }, 
      { key: "notCompleted", label: "Incomplete", matches: (todo) => !todo.completed }]
  },
  {
    sectionKey: "favorited",
    filterOptions: [{ key: "isFavorited", label: "Favorite", matches: (todo) => Boolean(todo.favorited)}, 
      { key: "notFavorited", label: "Not Favorite", matches: (todo) => !todo.favorited }]
  }
]

// Builds an OR-combined predicate function of all the active filters per section
function buildFilterSectionPredicates(filters, filterSchema) {
    const predicates = []

    for (const section of filterSchema) {
        const activeOptions = section.filterOptions.filter(
        (option) => Boolean(filters[option.key])
        )

        // No filter needed if none or all options are active
        if (activeOptions.length == 0 || activeOptions.length === section.filterOptions.length) {
        continue;
        }

        predicates.push((todo) => activeOptions.some((option) => option.matches(todo)))
    }

    return predicates
}

export function applyFilters(todos, filters, filterSchema = FILTER_SCHEMA) {
    const activeFilterPredicates = buildFilterSectionPredicates(filters, filterSchema)

    if (activeFilterPredicates.length === 0) {
        return todos;
    }

    return todos.filter((todo) => activeFilterPredicates.every((predicate) => predicate(todo)))
}