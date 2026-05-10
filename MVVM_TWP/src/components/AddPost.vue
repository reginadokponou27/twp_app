<template>

    <div v-if="isVisible">
        <el-dialog :visible="isVisible" @close="closeModal" command="show-modal" commandfor="newpost">
            <dialog id="newpost" aria-labelledby="dialog-title"
                class="fixed inset-0 size-auto max-h-none bg-transparent backdrop:bg-transparent">
                <el-dialog-backdrop class="fixed inset-0  bg-gray-900/30"></el-dialog-backdrop>

                <div tabindex="0"
                    class="flex min-h-full w-full items-end justify-center p-4 text-center  sm:items-center sm:justify-center sm:p-0">
                    <el-dialog-panel class="relative">

                        <div class="bg-slate-800/50 shadow-md rounded-xl p-2
                        border-double border-gray-200">

                            <div class="flex gap-2 justify-center p-2 bg-slate-700">


                                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor"
                                    class="bi bi-plus-lg border-gray-100 bg-slate-300" viewBox="0 0 16 16">
                                    <path fill-rule="evenodd"
                                        d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2" />
                                </svg>

                                <p class="text-2xl font-semibold text-gray-200">ADD NOTE</p>
                            </div>

                            <div>

                                <label for="titre" class="mb-2 text-sm mt-2 font-semibold text-gray-200">Title</label>

                                <input type="text" placeholder="Provide a title" name="titre" id="titre"
                                    class="border-1 text-stone-300  border-gray-300 rounded-md p-2 w-full mb-2"
                                    maxlength="255" v-model.trim="title">

                            </div>


                            <div>
                                <label for="contenu"
                                    class="mb-2 text-sm mt-2 font-semibold text-gray-200">Content</label>
                                <textarea class="border-1 border-gray-400 text-stone-300 rounded-md p-2 w-full mb-2"
                                    name="container" id="contenu" rows="5" cols="50"
                                    placeholder="Write your note here..." maxlength="1000"
                                    v-model.trim="content"></textarea>
                            </div>

                            <div class="flex gap-3 p-2 mt-5 bg-slate-700 justify-center">
                                <button type="button" command="close" commandfor="newpost"
                                    class="flex-1 px-4 py-2 text-amber-100 font-md border-2 border-gray-300 rounded-md font-medium hover:bg-gray-400">Cancel</button>

                                <button v-if="title === ''" type="button"
                                    class="flex-1 px-4 py-2 text-amber-50 font-md border-2 border-gray-300 rounded-md w-40 font-medium hover:bg-gray-400">Create
                                </button>
                                <button v-else type="button" @click="addPost"
                                    class="flex-1 px-4 py-2 text-amber-50 border-2 border-gray-300 rounded-md w-40 bg-slate-400 font-medium hover:bg-gray-400">Create
                                </button>
                            </div>

                        </div>

                    </el-dialog-panel>
                </div>
            </dialog>
        </el-dialog>
    </div>

</template>


<script setup>
import { usePostsStore } from '@/stores/postsStore';
import { ref } from 'vue';

const postsStore = usePostsStore()

const title = ref("")
const content = ref("")

const props = defineProps({
    isVisible: {
        type: Boolean,
        default: false,
    },
    categoryId: {
        type: Number,
    }
})

const emit = defineEmits(["update:visible"])
const closeModal = () => {
    emit("update:visible", false)
}


const addPost = async () => {

    const data = {

        'title': title.value,
        'content': content.value,
        'categories': [props.categoryId],
        'status': 'publish'
    }

    await postsStore.createPost(data)
    closeModal()
    title.value = ''
    content.value = ''
}

</script>