import React, { useEffect, useState } from "react";
import axios from "axios";

const GalleryUI = () => {
    const [pack, setPack] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const getData = async () => {
        setLoading(true)
        const res = await axios.get(
            `https://picsum.photos/v2/list?page=${page}&limit=30`,
        );
        setPack(res.data);
        setLoading(false)
    };

    let backWord = () => {
        if (page > 1) {
            setPage((page - 1));
        }
    };

    let forWord = () => {
        setPage((page + 1));
    };

    useEffect(() => {
        getData()
    }, [page])

    return (
        <div>
            <div className="flex justify-center items-center">
                <button
                    onClick={() => {
                        getData();
                    }}
                    className="bg-green-500 text-black text-2xl font-bold px-2 py-3 rounded-xl my-3 hover:bg-green-800 hover:text-white hover:scale-3d "
                >
                    Get Pictures
                </button>
            </div>
            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="w-12 h-12 border-4 border-gray-300 border-t-green-500 rounded-full animate-spin"></div>
                </div>
            ) :
                <>
                    <div className="flex gap-4 flex-wrap justify-center my-4">
                        {pack.map((pic, idx) => (
                            <div key={idx}>
                                <img
                                    className="h-50 w-50 object-cover rounded-xl"
                                    src={pic.download_url} 
                                    alt="pic"
                                    loading="lazy"
                                />
                                <h3 className="text-center py-3">{pic.author}</h3>
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-5 items-center justify-center my-5">
                        <button
                            onClick={backWord}
                            className="bg-gray-700 px-3 py-3 rounded-xl text-xl font-bold text-white hover:bg-gray-900"
                        >
                            Prev
                        </button>
                        <button
                            onClick={forWord}
                            className="bg-gray-700 px-3 py-3 rounded-xl text-xl font-bold text-white hover:bg-gray-900"
                        >
                            Next
                        </button>
                    </div>
                </>
            }
        </div>
    );
};

export default GalleryUI;
