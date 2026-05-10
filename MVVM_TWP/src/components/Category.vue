<template>
    <div>

        <div class="swim-lane">

            <div v-if="!editModal" class="top">

                <h3 class="heading">{{ category.name }}</h3>

                <el-dropdown class="inline-block">
                    <button
                        class=" actions inline-flex w-full justify-center gap-x-1.5 rounded-md px-3 py-2 text-sm font-semibold text-white ">
                        ...
                    </button>

                    <el-menu anchor="bottom end" popover
                        class="w-56 origin-top-right rounded-md bg-gray-800 outline-1 -outline-offset-1 outline-white/10 transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in">
                        <div class="p-2">
                            <button @click="editModal = true" command="show-modal" commandfor="editDialog"
                                class="actions edit w-[98%] flex rounded-md bg-white/10 text-sm font-semibold text-white inset-ring inset-ring-white/5">
                                <i class="fa-solid fa-pen-to-square">
                                </i>
                                Edit
                            </button>
                            <button @click="deleteModal = true" command="show-modal" commandfor="dialog"
                                class="actions delete w-[98%] flex rounded-md bg-white/10 text-sm font-semibold text-white inset-ring inset-ring-white/5">
                                <i class="fa-solid fa-trash">
                                </i>
                                Delete
                            </button>
                        </div>
                    </el-menu>
                </el-dropdown>

            </div>

            <!-- edit -->
            <div v-else class="top">
                <textarea maxlength="254" @keyup.enter="updateCategory(category.name)" type="text" v-model="category.name"></textarea>

                <div class="close" @click="editModal = false">x</div>
            </div>

            <Post v-for="post in postsStore.getPostsByCategory(props.category.id)" :post="post" :categoryId = "props.category.id" :key="post.id"></Post>

        </div>

        <div class="add" type="button" @click="addPost">

            <button type="button" @click="addPost" command="show-modal" commandfor="newpost"
                class="rounded-lg p-1 border-gray-100">
                <div class="flex justify-center items-center gap-2 ">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor"
                        class="bi bi-plus-square" viewBox="0 0 16 16">
                        <path
                            d="M14 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z" />
                        <path
                            d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
                    </svg>
                    <h1 class="text font-light text-amber-50">Add New Post-It</h1>

                </div>
            </button>

        </div>

        <!-- delete button -->
        <el-dialog v-if="deleteModal">
            <dialog id="dialog" aria-labelledby="dialog-title"
                class="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent">
                <el-dialog-backdrop
                    class="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></el-dialog-backdrop>

                <div tabindex="0"
                    class="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
                    <el-dialog-panel
                        class="relative transform overflow-hidden rounded-lg bg-gray-800 text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95">
                        <div class="bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                            <div class="sm:flex sm:items-start">
                                <div
                                    class="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full bg-red-500/10 sm:mx-0 sm:size-10">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
                                        data-slot="icon" aria-hidden="true" class="size-6 text-red-400">
                                        <path
                                            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
                                            stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </div>
                                <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                                    <h3 id="dialog-title" class="text-base break-all font-semibold text-white">delete {{
                                        category.name }}</h3>
                                    <div class="mt-2">
                                        <p class="text-sm break-all text-gray-400">Are you sure you want to
                                            delete this category? This action cannot be undone.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="bg-gray-700/25 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                            <button type="button" command="close" commandfor="dialog"
                                class="inline-flex w-full justify-center rounded-md bg-red-500 px-3 py-2 text-sm font-semibold text-white hover:bg-red-400 sm:ml-3 sm:w-auto"
                                @click="deleteModal = false; categoriesStore.deleteCategory(category.id); refresh()">Delete</button>
                            <button type="button" command="close" commandfor="dialog"
                                class="mt-3 inline-flex w-full justify-center rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20 sm:mt-0 sm:w-auto"
                                @click="deleteModal = false">Cancel</button>
                        </div>
                    </el-dialog-panel>
                </div>
            </dialog>
        </el-dialog>
    </div>

    <AddPost :categoryId="category.id" :isVisible="isVisible" @update:visible="isVisible = $event" :key="category"/>
</template>

<script setup>
import { ref } from 'vue';
import AddPost from './AddPost.vue';
import Post from './Post.vue';
import { usePostsStore } from '@/stores/postsStore';
import { useCategoriesStore } from '@/stores/categoriesStore';

const postsStore = usePostsStore()
const categoriesStore = useCategoriesStore()

const isVisible = ref(false)

const addPost = () => {

    isVisible.value = true;
}

const props = defineProps({
    category: Object,
    posts: Object
})

let fetch = postsStore.getPostsByCategory(props.category.id)

const posts = ref(fetch)

const deleteModal = ref(false)
const editModal = ref(false)

async function updateCategory(name) {
    if (name.trim() !== '') {
        
        categoriesStore.updateCategory( props.category.id, name)
        editModal.value = false
        
    }
}

setInterval(async () => { posts.value = postsStore.getPostsByCategory(props.category.id)}, 5000)
</script>

<style scoped>
.swim-lane {
    display: flex;
    flex-direction: column;
    gap: 12px;

    background: rgba(16, 18, 4);
    color: whitesmoke;
    box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.25);

    padding: 12px;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
    width: 255px;
    min-height: 120px;

    flex-shrink: 0;

    overflow-wrap: break-word;
}

.top {
    display: flex;
    gap: 5px;
    justify-content: space-between;
    flex-wrap: nowrap;
}

.heading {
    width: 85%;
    font-size: 22px;
    font-weight: bold;
    margin-bottom: 8px;
}

.actions {

    margin-top: 5px;
    margin-left: 5px;

    border-radius: 5px;

    padding: 5px;

    cursor: pointer;

    color: whitesmoke;

    align-items: center;

    gap: 20px;
}

.actions:hover.delete {

    background-color: rgb(190, 1, 1);
}

.actions:hover.edit {

    background-color: whitesmoke;
    color: black;
}

.actions:hover, .close:hover {

    background-color: rgba(36, 37, 40);
}

.add button {
    width: 100%;
    cursor: pointer;
    margin-top: 5px;
    padding: 5px 12px;
    border-radius: 0;

    border-bottom-left-radius: 10px;
    border-bottom-right-radius: 10px;

    width: 255px;

    background: rgba(16, 18, 4);
    color: whitesmoke;
    box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.25);
    display: flex;
    cursor: pointer;
}

.add button:hover {
    background-color: rgba(36, 37, 40);
}

.top input  {
    width: 100%;
    height: 35px;
    outline: none;

    border: 1px solid dimgray;
    
    background-color: rgba(36, 37, 40);

    padding: 2px;

    border-radius: 5px;
}

.close {

    width: 33px;

    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
}
</style>