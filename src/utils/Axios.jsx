import axios from 'axios'

const instance = axios.create({
    baseURL:"https://dummyjson.com"
})

instance.interceptors.request.use(
    function(config){

        console.log("req --->",config)
        return config
    },
    function(error){
        return Promise.reject(error)
    }
)

instance.interceptors.response.use(
    function(response){
        console.log("res --->",response)
        return response
    },
    function(error){

        return Promise.reject(error)
    }
)

export default instance