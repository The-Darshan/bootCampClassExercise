import { useEffect, useState } from "react"
import axios from "axios"
import React from "react"

const Home = () => {

    const [data,setData] = useState([]);
    const [searchId, setSearchId] = useState("");

    const apiCall = async () => {
        try{
            let res = await axios.get('https://randomuser.me/api?results=10');
            console.log(res.data.results);
            setData(res.data.results);
        }catch(err){
            alert("Something went wrong");
            console.log("Error:",err);
        }
    }

    useEffect(() => {
       apiCall();
    }, [])

  return (
    <div>

            <div className="p-4">
                <h2 className="text-2xl font-semibold mb-4">Employees</h2>

                <div className="mb-4 flex items-center gap-2">
                    <label htmlFor="search" className="font-medium">Search by ID:</label>
                    <input
                        id="search"
                        type="text"
                        className="border px-2 py-1 rounded"
                        placeholder="enter id (uuid)"
                        value={searchId}
                        onChange={(e) => setSearchId(e.target.value)}
                    />
                    <button
                        className="ml-2 px-3 py-1 bg-gray-200 rounded"
                        onClick={() => setSearchId("")}
                    >
                        Clear
                    </button>
                </div>

                {data && data.length > 0 ? (
                    <div className="overflow-auto">
                        <table className="min-w-full border-collapse table-auto">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="border px-3 py-2 text-left">ID</th>
                                    <th className="border px-3 py-2 text-left">Name</th>
                                    <th className="border px-3 py-2 text-left">Gender</th>
                                    <th className="border px-3 py-2 text-left">Email</th>
                                    <th className="border px-3 py-2 text-left">Picture</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data
                                    .filter((user) =>
                                        searchId.trim() === ""
                                            ? true
                                            : (user.login && user.login.uuid && user.login.uuid.toLowerCase().includes(searchId.toLowerCase()))
                                    )
                                    .map((user, idx) => (
                                        <tr key={user.login?.uuid || idx} className="odd:bg-white even:bg-gray-50">
                                            <td className="border px-3 py-2 align-top text-sm">{user.login?.uuid}</td>
                                            <td className="border px-3 py-2 align-top">
                                                {`${user.name?.title ? user.name.title + ' ' : ''}${user.name?.first ?? ''} ${user.name?.last ?? ''}`}
                                            </td>
                                            <td className="border px-3 py-2 align-top">{user.gender}</td>
                                            <td className="border px-3 py-2 align-top">{user.email}</td>
                                            <td className="border px-3 py-2 align-top">
                                                    <img src={user.picture.thumbnail} alt="thumb" className="w-12 h-12 rounded-full" />
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div>Loading...</div>
                )}
            </div>

    </div>
  )
}

export default Home
