<template>
    <div v-if="!editPost" class="container">
        <p class="task" draggable="true" @click="modal = true">
            {{ postTitle }}
        </p>
        <span class="editPost" @click.stop="editPost = true"><i class="fa-solid fa-pen-to-square"></i></span>
        <span class="deletePost" @click.stop="postsStore.deletePost(post.id)"><i class="fa-solid fa-trash"></i></span>
    </div>
    <div v-else class="container editPart">
        <textarea maxlength="255" @keyup.enter="updatePost(postTitle)" type="text" class="bg-gray-800 w-full p-1 rounded-xl" v-model="postTitle">
        </textarea>
        <span class="editPost" @click.stop="editPost = false"><i class="fa-solid fa-x"></i></span>
    </div>

    <div v-if="modal"
        class="fixed w-100vh inset-0 bg-[#00000080] backdrop-blur-xs bg-opacity-50 flex items-center justify-center detailsModal">

        <div class="bg-slate-900 max-w-3xl mx-auto p-6 border-2 border-gray-400 shadow-lg rounded-xl ">

            <div class="flex justify-end">
            <button class="text-slate-500 cursor-pointer hover:scale-125 "
                    @click="modal = false"><i class="fa-solid fa-xmark"></i></button>
                    </div>
            <div class="">
                <div class="flex justify-center font-bold text-2xl">
                    DETAILS
                </div>

                <div>
                    <div>
                        <h1 class=" text-2xl font-semibold ">Title</h1>
                        <h2 v-if="modalEditTitle === false" @click.stop="modalEditTitle = true" class="text-md text-gray-400 mb-4 cursor-pointer">{{ postTitle }}</h2>
                        <div v-else class="container bg-gray-800 rounded-xl">
                            <textarea maxlength="255" class="w-full bg-gray-800 rounded-xl p-1" v-model="postTitle" @keyup.enter="updatePost(postTitle)" type="text">
                            </textarea>
                            <span class="editPost" @click.stop="modalEditTitle = false"><i class="fa-solid fa-x"></i></span>
                        </div>
                    </div>

                    <div>
                        <h1 class=" text-2xl font-semibold ">Description</h1>
                        <p v-if="modalEditContent === false"  @click.stop="modalEditContent = true" class="text-md text-gray-400 mb-4 cursor-pointer" v-html="postContent"></p>
                        <div v-else class="container bg-gray-800 rounded-xl">
                            <textarea maxlength="1000" class="w-full bg-gray-800 rounded-xl p-1" rows="5" v-model="postContent"  @keyup.enter="updatePostContent(postContent)" type="text"></textarea>
                            <span class="editPost" @click.stop="modalEditContent = false"><i class="fa-solid fa-x"></i></span>
                        </div>
                    </div>

                </div>
            </div>

            <div>
                <div class="text-3xl font-bold">
                    💬 COMMENTS
                    <div class=" border-slate-500 border-2 rounded-lg mt-6 ">
                        <div class="flex gap-4 mt-4 mb-4 px-2 ">
                            <h1 class="text-xl font-semibold  text-indigo-500 border rounded-lg w-20 text-center hover:scale-125"> Edit
                            </h1>
                            <h2 class="text-xl font-semibold  text-red-500 border rounded-lg w-20 text-center hover:scale-125">Delete
                            </h2>
                        </div>
                    </div>

                </div>
                <textarea class="border-2 border-slate-500 text-stone-400 rounded-md p-2 w-full mx-auto mb-2 mt-6"
                    name="container" id="contenu" rows="5" cols="50" placeholder="Write your comment here..."
                    maxlength="1000" v-model.trim="content"></textarea>
            </div>
            <div>
                <div class="flex gap-4 mt-2">
                    <h3 class="text-xl font-semibold border rounded-lg w-20 text-center text-slate-500 hover:scale-125 ">+Add</h3>


                </div>
            </div>
        </div>
    </div>



</template>

<script setup>
import { onMounted, ref } from 'vue';
import { usePostsStore } from '@/stores/postsStore';

const postsStore = usePostsStore()

const props = defineProps({
    post: Object
})

const postTitle = ref('')
const postContent = ref('')

const modal = ref(false)

const modalEditTitle = ref(false)
const modalEditContent = ref(false)

const editPost = ref(false)

async function updatePost(name) {
    if (name.trim() !== '') {

        const data = { 'title': name }

        postsStore.updatePost(props.post.id, data)
        editPost.value = false
        modalEditTitle.value = false

    }
}

async function updatePostContent(content) {
    if (content.trim() !== '') {

        const data = { 'content': content }

        postsStore.updatePost(props.post.id, data)
        modalEditContent.value = false

    }
}

//drag & drop logic
onMounted(() => {

    postTitle.value = props.post.title.rendered
    postContent.value = props.post.content.rendered
    postContent.value = postContent.value.replace(/<[^>]*>/g, '')

    // Drag.js
    const draggables = document.querySelectorAll(".task");
    const droppables = document.querySelectorAll(".swim-lane");

    draggables.forEach((task) => {
        task.addEventListener("dragstart", () => {
            task.classList.add("is-dragging");
        });
        task.addEventListener("dragend", () => {
            task.classList.remove("is-dragging");
        });
    });

    droppables.forEach((zone) => {
        zone.addEventListener("dragover", (e) => {
            e.preventDefault();

            const bottomTask = insertAboveTask(zone, e.clientY);
            const curTask = document.querySelector(".is-dragging");

            if (!bottomTask) {
                zone.appendChild(curTask);
            }
            else {
                zone.insertBefore(curTask, bottomTask);
            }
        });

    });

    const insertAboveTask = (zone, mouseY) => {
        const els = zone.querySelectorAll(".task:not(.is-dragging)");

        let closestTask = null;
        let closestOffset = Number.NEGATIVE_INFINITY;

        els.forEach((task) => {
            const { top } = task.getBoundingClientRect();

            const offset = mouseY - top;

            if (offset < 0 && offset > closestOffset) {
                closestOffset = offset;
                closestTask = task;
            }
        });

        return closestTask;
    };

    setInterval(() => {

        // Drag.js
        const draggables = document.querySelectorAll(".task");
        const droppables = document.querySelectorAll(".swim-lane");

        draggables.forEach((task) => {

            task.addEventListener("dragstart", () => {

                task.classList.add("is-dragging");

            });

            task.addEventListener("dragend", () => {

                task.classList.remove("is-dragging");

            });

        });

        droppables.forEach((zone) => {

            zone.addEventListener("dragover", (e) => {
                e.preventDefault();
                const bottomTask = insertAboveTask(zone, e.clientY);
                const curTask = document.querySelector(".is-dragging");

                if (!bottomTask) {

                    zone.appendChild(curTask);

                }

                else {

                    zone.insertBefore(curTask, bottomTask);

                }

            });

        });

        const insertAboveTask = (zone, mouseY) => {

            const els = zone.querySelectorAll(".task:not(.is-dragging)");

            let closestTask = null;

            let closestOffset = Number.NEGATIVE_INFINITY;

            els.forEach((task) => {

                const { top } = task.getBoundingClientRect();

                const offset = mouseY - top;

                if (offset < 0 && offset > closestOffset) {
                    closestOffset = offset;
                    closestTask = task;
                }

            });
            return closestTask;

        };
    }, 5000)

    // todo.js
    // const form = document.getElementById("todo-form");
    // const input = document.getElementById("todo-input");

    // form.addEventListener("submit", (e) => {
    //     e.preventDefault();
    //     const value = input.value;

    //     if (!value) return;

    //     const newTask = document.createElement("p");
    //     newTask.classList.add("task");
    //     newTask.setAttribute("draggable", "true");
    //     newTask.innerText = value;

    //     newTask.addEventListener("dragstart", () => {
    //         newTask.classList.add("is-dragging");
    //     });

    //     newTask.addEventListener("dragstart", () => {
    //         newTask.classList.remove("is-dragging");
    //     });
    //     todoLane.appendChild(newTask);

    //     input.value = "";
    // })

})
</script>

<style scoped>
.task {
    position: relative;
    background-color: whitesmoke;
    color: black;
    box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.15);

    padding: 12px;
    border-radius: 10px;

    font-size: 16px;
    cursor: grab;
}

.detailsModal {
    z-index: 100000;
}

.is-dragging {
    scale: 1.05;
    box-shadow: 0px 5px 15px #00000040;
    border: 1px solid #15448f;
    background: rgb(50, 50, 50);
    color: white;
    cursor: grabbing;
}

.editPost {
    position: absolute;
    top: -5px;
    right: -8px;

    background-color: gainsboro;
    color: black;

    padding: 1px;

    border: 1px solid black;
    border-radius: 5px;

    display: none;

    cursor: pointer;
}

.deletePost {
    position: absolute;
    top: -5px;
    right: 22px;

    background-color: gainsboro;
    color: black;

    padding: 1px;

    border: 1px solid black;
    border-radius: 5px;

    display: none;

    cursor: pointer;
}

.container {
    position: relative;
}
.container:hover .editPost,
.container:hover .deletePost {
    display: block;
}

.editPart .editPost {
    display: block;
}
</style>