import { defineStore } from "pinia"

const apiKey = import.meta.env.VITE_API_KEY
const siteUrl = import.meta.env.VITE_SITE_URL

// categories store
export const usePostsStore = defineStore('posts', {

    // store variables
    state: () => ({

        postsTable: []

    }),

    // store functions
    actions: {

        //get all posts

        async getPosts() {

            return new Promise((resolve, reject) => {

                //create url
                const url = `${siteUrl}/wp-json/wp/v2/posts`

                // create options

                const options = {

                    method: "GET",
                    headers: { 'content-type': 'application/json' },
                }

                //fetch
                try {
                    fetch(url, options)
                        .then((response) => response.json())
                        .then((response => {
                            this.postsTable = response;
                            resolve(response) }))
                        

                } catch (error) {

                    console.error(error)
                    reject(false)
                }

            })
        },

        //create a post
        async createPost(data) {

            return new Promise((resolve, reject) => {

                //create url
                const url = `${siteUrl}/wp-json/wp/v2/posts`


                //fetch

                try {
                    fetch(url, {

                        method: "POST",
                        headers: {
                            'Content-Type': 'application/json',
                            Authorization:  `Bearer ${apiKey}`
                        },
                        body: JSON.stringify(data)
                    })
                        .then((response) => response.json())
                        .then((response => { 
                            this.getPosts()
                            resolve(response)
                        }))


                } catch (error) {
                    console.error(error)
                    reject(false)

                }


            })

        },

        //update post
        async updatePost(id, newPost) {

            return new Promise((resolve, reject) => {

                //create url
                const url = `${siteUrl}/wp-json/wp/v2/posts/${id}`


                //fetch

                try {
                    fetch(url, {

                        method: "POST",
                        headers: {
                            'Content-Type': 'application/json',
                            Authorization:  `Bearer ${apiKey}`
                        },
                        body: JSON.stringify(newPost)
                    })
                        .then((response) => response.json())
                        .then((response => { 
                            this.getPosts()
                            resolve(response)
                        }))


                } catch (error) {
                    console.error(error)
                    reject(false)

                }


            })

        },

        //delete post
        async deletePost(id){

            return new Promise((resolve, reject) => {

                //create url
                const url = `${siteUrl}/wp-json/wp/v2/posts/${id}`


                //fetch

                try {
                fetch(url,{

                    method: "DELETE",
                    headers: {
                        'Content-Type' : 'application/json',
                        Authorization : `Bearer ${apiKey}`
                    },
                    
                })
                .then((response)=>response.json())
                .then((response=>{
                    this.getPosts()
                    resolve(response)
                }))


                } catch (error) {
                    console.error(error)
                    reject(false)

                }


            })
        },


        getPostsByCategory(id){

            const result = this.postsTable.filter((post)=> post.categories.includes(id))
            return result
        }

    },
});
