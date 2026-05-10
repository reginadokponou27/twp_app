<template>
    <section class="board">

        <div class="lanes">

            <suspense>
                <Category v-for="category in categoriesStore.categoriesTable" :category = "category" :key="category.id"></Category>
            
                <template #fallback>
                
                </template>
            </suspense>

            <div v-if="!modal" class="addCategory" @click="modal = true">
                + add another list
            </div>
            <div v-else class="categoryModal">

                <input type="text" v-model="title" placeholder="Enter list name...">

                <div class="flex mt-2 gap-2">

                    <div v-if="title.trim() === ''" class="disabled">confirm</div>
                    <div v-else class="confirm" @click="categoriesStore.createCategory(title); modal = false">confirm</div>
                    <div class="close" @click="modal = false">x</div>
                </div>
            </div>

        </div>
    </section>
</template>

<script setup>
import { ref } from 'vue';
import { useCategoriesStore } from '@/stores/categoriesStore';
import Category from './Category.vue';
import { usePostsStore } from '@/stores/postsStore';

const categoriesStore = useCategoriesStore()
const postsStore = usePostsStore()

categoriesStore.getCategories()
postsStore.getPosts()


const modal = ref(false)

const title = ref('')
</script>

<style scoped>
.board {
    width: 100%;
    margin: 0px auto;
    padding: 30px;
    height: 95vh;
    overflow: scroll;

    background-image: url("../../public/pexels-eberhardgross-28217963.webp");
    background-position: center;
    background-size: cover;

}

/* Board */
.lanes {
    display: flex;
    align-items: flex-start;
    justify-content: start;
    gap: 16px;

    padding: 24px 32px;

    overflow: scroll;
    height: 100%;

    background-color: rgba(245, 245, 245, 0.178);

    border: 1px solid dimgray;
    border-radius: 20px;
}

.addCategory, .categoryModal {

width: 255px;
box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.15);
padding: 12px;
border-radius: 10px;

flex-shrink: 0;

font-size: 16px;
background-color: rgba(245, 245, 245, 0.315);
}

.addCategory {
    color: black;

    cursor: grab;

    display: flex;
    justify-content: center;
}

.addCategory:hover {
    transform: scale(1.02);
}

.categoryModal {
    background-color: black;
    color: whitesmoke;
}

.categoryModal input  {
    width: 100%;
    height: 35px;
    outline: none;

    border: 1px solid dimgray;
    
    background-color: rgba(36, 37, 40);

    padding: 2px;

    border-radius: 5px;
}

.confirm, .disabled, .close {
    border-radius: 5px;
    padding: 5px;
}

.confirm {
    background-color: #1767e7;
    cursor: pointer;
}

.disabled {
    background-color: #27303d;
    cursor:not-allowed;
}

.close {
    background-color: dimgray;
    width: 33px;

    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
}

</style>