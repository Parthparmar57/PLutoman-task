function TaskFilter({ filters, setFilters }) {

    const handleChange = (e) => {
        setFilters(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const clearFilters = () => {
        setFilters({
            search: "",
            status: "",
            category: "",
            priority: ""
        });
    };

    // Add return JSX here
    return (
    <div className="task-filters">

        <input
            name="search"
            placeholder="Search tasks..."
            value={filters.search}
            onChange={handleChange}
        />

        <select
            name="status"
            value={filters.status}
            onChange={handleChange}
        >
            <option value="">All Status</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
        </select>

        <input
            name="category"
            placeholder="Filter by category"
            value={filters.category}
            onChange={handleChange}
        />

        <select
            name="priority"
            value={filters.priority}
            onChange={handleChange}
        >
            <option value="">All Priorities</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
        </select>

        <button onClick={clearFilters}>
            Clear Filters
        </button>

    </div>
);
}

export default TaskFilter;