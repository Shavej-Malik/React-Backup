import { api } from "../Config/Api"


export const GamesLoader = async ({ request }) => {

    // console.log(request.url)
    const url = new URL(request.url)
    console.log(url)
    const search = url.searchParams.get('search') || ""
    const params = {
        key: import.meta.env.VITE_API_KEY,
    }
    if(search){
        params.search = search
    }

    const res = await api.get('/games',{params})
    return res;
}

export const GamesDetailsLoader = async ({ params }) => {
    console.log(params)
    try {
        const res = await api.get(`/games/${params.id}`, {
            params: {
                key: import.meta.env.VITE_API_KEY
            }
        })
        return res
    } catch (error) {

    }
}