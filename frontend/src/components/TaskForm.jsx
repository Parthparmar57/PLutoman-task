import { useState, useEffect } from "react";
import api from "../services/api.js";

function TaskForm({ onTaskCreated, editingTask, setEditingTask }) {
    const [task, setTask] = useState({
        title: "",
        description: "",
        category: "",
        dueDate: "",
        status: "Pending",
        priority: "Medium"
    });

    const [aiLoading, setAiLoading] = useState(false);
    const [suggestion, setSuggestion] = useState(null);
    const [aiError, setAiError] = useState("");

    const [summary, setSummary] = useState(null);
    const [summaryLoading, setSummaryLoading] = useState(false);
    const [summaryError, setSummaryError] = useState("");
    const today = new Date().toLocaleDateString("en-CA");
    useEffect(() => {
        if (editingTask) {
            setTask({
                title: editingTask.title,
                description: editingTask.description,
                category: editingTask.category || "",
                dueDate: editingTask.dueDate?.slice(0, 10) || "",
                status: editingTask.status,
                priority: editingTask.priority
            });

            setSuggestion(null);
            setAiError("");
            setSummary(null);
            setSummaryError("");
        }
    }, [editingTask]);

    // Add handlers and form here
    const handleChange = (e) => {
        setTask({
            ...task,
            [e.target.name]: e.target.value
        });

        setSuggestion(null);
        setAiError("");

        // Clear previous AI summary
        setSummary(null);
        setSummaryError("");
    };

    const handleRecommendPriority = async () => {
        try {
            setAiLoading(true);
            setAiError("");
            setSuggestion(null);

            const response = await api.post("/ai/priority", task);

            setSuggestion(response.data.data);

        } catch (error) {
            setAiError("AI recommendation unavailable");
        } finally {
            setAiLoading(false);
        }
    };

    const handleSummarize = async () => {
        try {
            setSummaryLoading(true);
            setSummaryError("");
            setSummary(null);

            const response = await api.post("/ai/summary", {
                description: task.description
            });

            setSummary(response.data.data);

        } catch (error) {
            setSummaryError("AI summary unavailable");
        } finally {
            setSummaryLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!editingTask && task.dueDate && task.dueDate < today) {
            alert("Due date cannot be in the past");
            return;
        }
        try {
            if (editingTask) {
                await api.put(`/tasks/${editingTask._id}`, task);
                setEditingTask(null);
            } else {
                await api.post("/tasks", task);
            }

            setTask({
                title: "",
                description: "",
                category: "",
                dueDate: "",
                status: "Pending",
                priority: "Medium"
            });

            setSuggestion(null);
            setAiError("");
            setSummary(null);
            setSummaryError("");
            onTaskCreated();

        } catch (error) {
            alert(error.response?.data?.message || "Failed to save task");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>{editingTask ? "Edit Task" : "Create Task"}</h2>

            <input
                name="title"
                placeholder="Enter title"
                value={task.title}
                onChange={handleChange}
                required
            />

            <textarea
                name="description"
                placeholder="Enter description"
                value={task.description}
                onChange={handleChange}
                required
            />

            <button
                type="button"
                onClick={handleSummarize}
                disabled={summaryLoading || !task.description.trim()}
            >
                {summaryLoading ? "Generating..." : "Generate AI Summary"}
            </button>built

            {summaryError && <p>{summaryError}</p>}

            {summary && (
                <div>
                    <h3>AI Summary</h3>
                    <p>{summary.summary}</p>

                    <h4>Action Items</h4>

                    <ul>
                        {summary.actionItems.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>
            )}

            <input
                name="category"
                placeholder="Category"
                value={task.category}
                onChange={handleChange}
            />

            <input
                type="date"
                name="dueDate"
                value={task.dueDate}
                onChange={handleChange}
                min={editingTask ? undefined : today}
            />

            <select
                name="status"
                value={task.status}
                onChange={handleChange}
            >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
            </select>

            <select
                name="priority"
                value={task.priority}
                onChange={handleChange}
            >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
            </select>

            <button
                type="button"
                onClick={handleRecommendPriority}
                disabled={aiLoading || !task.title || !task.description}
            >
                {aiLoading ? "Analyzing..." : "Suggest Priority with AI"}
            </button>

            {aiError && <p>{aiError}</p>}

            {suggestion && (
                <div>
                    <h3>AI Recommendation</h3>

                    <p>Suggested Priority: {suggestion.priority}</p>
                    <p>Reason: {suggestion.reason}</p>

                    <button
                        type="button"
                        onClick={() => {
                            setTask(prev => ({
                                ...prev,
                                priority: suggestion.priority
                            }));
                            setSuggestion(null);
                        }}
                    >
                        Apply Suggestion
                    </button>

                    <button
                        type="button"
                        onClick={() => setSuggestion(null)}
                    >
                        Ignore
                    </button>
                </div>
            )}

            <button type="submit">
                {editingTask ? "Update Task" : "Create Task"}
            </button>
            {editingTask && (
                <button
                    type="button"
                    onClick={() => {
                        setEditingTask(null);

                        setTask({
                            title: "",
                            description: "",
                            category: "",
                            dueDate: "",
                            status: "Pending",
                            priority: "Medium"
                        });

                        setSuggestion(null);
                        setAiError("");
                        setSummary(null);
                        setSummaryError("");
                    }}
                >
                    Cancel Edit
                </button>
            )}
        </form>
    );
}

export default TaskForm;