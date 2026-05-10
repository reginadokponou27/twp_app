import { defineStore } from "pinia";

const apiKey = import.meta.env.VITE_API_KEY
const siteUrl = import.meta.env.VITE_SITE_URL

// categories store
export const useCategoriesStore = defineStore('categories', {

    // store variables
    state: () => ({

        categoriesTable: []

    }),

    // store functions
    actions: {

        /* GET FUNCTIONS */

        // get all categories
        async getCategories() {

            return new Promise((resolve, reject) => {
                
                // create the url
                const url = `${siteUrl}/wp-json/wp/v2/categories`
                
                // create options
                const options = {
    
                    method: "GET",
                    headers: {'Content-type': 'application/json'},
                }

                try {

                    //fetch
                    fetch(url, options)
                        .then((response) => response.json())
                            .then((data) => {
                                this.categoriesTable = data
                                resolve(data)
                            })
    
                } catch (error) {
                    console.error(error)
                    reject(false)
                }
            })

        },

        //get a category by his id
        async getCategoryById(id) {

            return new Promise((resolve, reject) => {
                
                this.getCategories()
                    .then(() => {
    
                        const founded = this.categoriesTable.find(category => category.id === id)
                        if (founded) {
                            
                            resolve(founded)
                        } else {
                            
                            reject(false)
                        }
                    })
            })

        },

        /* POST FUNCTIONS */

        //create a category
        async createCategory(name) {

            return new Promise((resolve, reject) => {
                
                //create the url
                const url = `${siteUrl}/wp-json/wp/v2/categories`

                //options
                const options = {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${apiKey}`
                    },
                    body: JSON.stringify(
                        {
                            'name': name
                        }
                    )
                }

                try {
                    
                    fetch(url, options)
                        .then(response =>
                            {

                                this.getCategories()
                                response.json()
                            }
                        )
                        .then(data => resolve(data))

                } catch (error) {

                    console.error(error)
                    reject(false)
                }

            })
        },

        //update a category
        async updateCategory(id, name) {

            return new Promise((resolve, reject) => {
                
                //create the url
                const url = `${siteUrl}/wp-json/wp/v2/categories/${id}`

                //options
                const options = {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization:`Bearer ${apiKey}`
                    },
                    body: JSON.stringify(
                        {
                            'name': name
                        }
                    )
                }

                try {
                    
                    fetch(url, options)
                        .then(response => {
                            this.getCategories()
                            response.json()
                        })
                        .then(data => resolve(data))

                } catch (error) {

                    console.error(error)
                    reject(false)
                }

            })
        },

        /* DELETE FUNCTIONS */

        //delete a function
        async deleteCategory(id) {

            return new Promise((resolve, reject) => {
                
                //create the url
                const url = `${siteUrl}/wp-json/wp/v2/categories/${id}?force=true`

                //options
                const options = {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization:`Bearer ${apiKey}`
                    },
                }

                try {
                    
                    fetch(url, options)
                        .then(response =>
                            {
                                this.getCategories()
                                response.json()
                            }
                        )
                        .then(data => resolve(data))

                } catch (error) {

                    console.error(error)
                    reject(false)
                }

            })
        },

    },
})