import React, { useContext } from "react"
import { AppContext } from "../../context/AppContext"

const Dashboard = () => {

  const { products, trainers, abonements } = useContext(AppContext)

  return (
    <div className="flex flex-col gap-8">

      <h1 className="text-3xl font-bold">
        Admin Panel
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-gray-500">Products</p>
          <p className="text-3xl font-bold">{products.length}</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-gray-500">Trainers</p>
          <p className="text-3xl font-bold">{trainers.length}</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-gray-500">Memberships</p>
          <p className="text-3xl font-bold">{abonements.length}</p>
        </div>

      </div>

    </div>
  )
}

export default Dashboard