"use client"

import { useEffect, useState } from "react"
import api from "@/services/api"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"


type Overview = {
  revenue: number
  profit: number
  active_users: number
  meetings_today: number
  ai_alerts: number
  revenue_growth: number
  profit_growth: number
}

type Meeting = {
  title: string
  time: string
  status: string
}

type RevenuePoint = {
  month: string
  revenue: number
}

export default function DashboardPage() {

  const [overview, setOverview] = useState<Overview | null>(null)
  const [chartData, setChartData] = useState<RevenuePoint[]>([])
  const [meetings, setMeetings] = useState<Meeting[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  // ✅ ALWAYS define function BEFORE useEffect
  const fetchDashboardData = async () => {

    try {

      const [overviewRes, chartRes, meetingsRes] = await Promise.all([
        api.get("/analytics/overview"),
        api.get("/analytics/revenue-chart"),
        api.get("/meetings")
      ])

      setOverview(overviewRes.data)
      setChartData(chartRes.data)
      setMeetings(meetingsRes.data)

    } catch (error) {
  console.error("Dashboard fetch error:", error)
  setError("Failed to load dashboard data")
  } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
  // eslint-disable-next-line react-hooks/set-state-in-effect
  fetchDashboardData()
}, [])

  if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-lg font-medium">
        Loading Executive Dashboard...
      </div>
    </div>
  )
}
if (!overview) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      No dashboard data available
    </div>
  )
}
if (error) {
  return (
    <div className="min-h-screen flex items-center justify-center text-red-500">
      {error}
    </div>
  )
}
  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        AI Executive Intelligence Dashboard
      </h1>

      {/* KPI CARDS */}
      <div className="grid grid-cols-4 gap-4 mb-8">

        <div className="bg-white p-6 rounded-2xl shadow">
          <p className="text-sm text-gray-500">Revenue</p>
          <p className="text-3xl font-bold">
            ${overview.revenue.toLocaleString()}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <p className="text-sm text-gray-500">Profit</p>
          <p className="text-3xl font-bold">
            ${overview.profit.toLocaleString()}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <p className="text-sm text-gray-500">Active Users</p>
          <p className="text-3xl font-bold">
            {overview.active_users}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <p className="text-sm text-gray-500">Meetings Today</p>
          <p className="text-3xl font-bold">
            {overview.meetings_today}
          </p>
        </div>

      </div>

      <div className="mb-8 bg-white p-6 rounded-2xl shadow">
  <h2 className="text-xl font-bold">
    AI Executive Summary
  </h2>

  <p className="text-gray-600 mt-2">
    Revenue growth is stable with strong SaaS performance.
    Meeting load is increasing, indicating active strategic planning.
    No critical anomalies detected in financial metrics.
  </p>
</div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-3 gap-6">

        {/* CHART */}
        <div className="col-span-2 bg-white p-6 rounded-2xl shadow">

          <h2 className="text-2xl font-bold mb-6">
            Revenue Trend
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <LineChart data={chartData}>

              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#000"
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

        {/* MEETINGS */}
        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-2xl font-bold mb-6">
            Today&apos;s Meetings
          </h2>

          <div className="space-y-4">

            {meetings.map((meeting, index) => (

              <div
                key={index}
                className="border p-4 rounded-xl"
              >

                <p className="font-bold">
                  {meeting.title}
                </p>

                <p className="text-sm text-gray-600">
                  {meeting.time}
                </p>

                <p className="text-xs text-gray-500">
                  {meeting.status}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </main>
  )
}