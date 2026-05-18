import { useState } from "react";
import StatsGrid from "./StatsGrid.jsx";
import FilterBar from "./FilterBar.jsx";

export default function Dashboard() {
    const [filter, setFilter] = useState("all");

    const statsData = [
        { label: "Users", value: 1200, trend: "up", category: "user" },
        { label: "Revenue", value: 5000, unit: "$", trend: "up", category: "finance" },
        { label: "Orders", value: 320, trend: "down", category: "order" },
    ];

    const filteredStats =
        filter === "all"
            ? statsData
            : statsData.filter((s) => s.category === filter);

    return (
        <div>
            <FilterBar
                options={["all", "user", "finance", "order"]}
                selected={filter}
                onSelect={setFilter}
            />

            <StatsGrid stats={filteredStats} />
        </div>
    );
}
