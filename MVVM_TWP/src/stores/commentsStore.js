import { defineStore } from "pinia";

const apiKey = import.meta.env.VITE_API_KEY
const siteUrl = import.meta.env.VITE_SITE_URL

// comments store
export const useCommentsStore = defineStore('comments', {

    // store variables
    state: () => ({

        commentsTable: []

    }),

    // store functions
    actions: {

        //get all comments
        async getComments() {

            return new Promise((resolve, reject) => {

            //create the url
            const url = `${siteUrl}/wp-json/wp/v2/comments`

            //create options
            const options = {

                method: "GET",
                headers: {'Content-type': 'application/json'},
            }

            try {

                //fetch
                fetch(url, options)
                    .then((response) => response.json())
                    .then((response) => {resolve(response)})

            } catch (error) {
                console.error(error)
                reject(false)
            }

            })
        },

        //get a comments by it's id
        async createComment(table) {

            return new Promise((resolve, reject) => {

                //create the url
                const url = `${siteUrl}/wp-json/wp/v2/comments`

                //create options

                const options = {

                    method: "POST",
                    headers: { 'Content-type': 'application/json', 'Authorization': `Bearer ${apiKey}`},
                    body: JSON.stringify(table)
                }

                try {

                //fetch
                fetch(url, options)
                    .then((response) => response.json())
                    .then((response) => {
                        this.getComments()
                        resolve(response)
                    })

                } catch (error) {
                    console.error(error)
                    reject(false)
                }

            })
        },


        async updateComment(id, table) {

            return new Promise((resolve, reject) => {

                //create the url
                const url = `${siteUrl}/wp-json/wp/v2/comments/${id}`

                //create options

                const options = {

                    method: "POST",
                    headers: { 'Content-type': 'application/json', 'Authorization': `Bearer ${apiKey}`},
                    body: JSON.stringify(table)
                }

                try {

                //fetch
                fetch(url, options)
                    .then((response) => response.json())
                    .then((response) => {
                        this.getComments()
                        resolve(response)
                    })

                } catch (error) {
                    console.error(error)
                    reject(false)
                }

            })
        },

        async deleteComment(id) {

            return new Promise((resolve, reject) => {

                //create the url
                const url = `${siteUrl}/wp-json/wp/v2/comments/${id}?force=true`

                //create options

                const options = {

                    method: "DELETE",
                    headers: { 'Content-type': 'application/json', 'Authorization': `Bearer ${apiKey}`},
                }

                try {

                //fetch
                fetch(url, options)
                    .then((response) => response.json())
                    .then((response) => {
                        this.getComments()
                        resolve(response)
                        alert("Comment delete succesfully")
                    })

                } catch (error) {
                    console.error(error)
                    reject(false)
                }

            })
        },

    },
})