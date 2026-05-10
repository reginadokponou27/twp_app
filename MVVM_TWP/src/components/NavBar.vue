<template>
    <nav class="bg-gray-900 text-white px-4 py-2 h-12 flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center space-x-2">
            <div class="w-6 h-6 bg-gray-500 rounded-sm flex items-center justify-center">
                <!-- Icône Trello (placeholder carré) -->
                <span class="text-xl font-bold">T</span>
            </div>
            <span class="font-bold text-2xl">Tralli</span>
        </div>

        <!-- Barre de recherche + bouton -->
        <!-- <div class="flex items-center space-x-2 w-1/2">
            <div class="flex items-center w-full">
                <input type="text" placeholder="Parcourir"
                    class="w-full px-3 py-1 text-sm text-gray-200 placeholder-gray-400 bg-gray-800 border border-gray-700 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <button class="px-3 py-1 text-sm font-medium bg-blue-500 hover:bg-blue-600 rounded-r-md">
                    Créer
                </button>
            </div>
        </div> -->

        <!-- Icônes à droite -->
        <!-- <div class="flex items-center space-x-4">

            <button class="relative">

                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-300" viewBox="0 0 20 20"
                    fill="currentColor">
                    <path
                        d="M10 2a6 6 0 00-6 6v3.586L3.293 13.293a1 1 0 001.414 1.414L6 14.414V16a2 2 0 002 2h4a2 2 0 002-2v-1.586l1.293 1.293a1 1 0 001.414-1.414L16 11.586V8a6 6 0 00-6-6z" />
                </svg>
                <span class="absolute -top-1 -right-1 px-1 text-xs bg-red-600 text-white rounded-full">9+</span>
            </button>

            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-300" viewBox="0 0 20 20"
                fill="currentColor">
                <path
                    d="M9.586 3.586A2 2 0 0010 5v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h4a2 2 0 011.586.586zM14 5a1 1 0 10-2 0v10a1 1 0 102 0V5z" />
            </svg>

            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-300" viewBox="0 0 20 20"
                fill="currentColor">
                <path fill-rule="evenodd"
                    d="M18 10A8 8 0 114 10a8 8 0 0114 0zM9 7a1 1 0 112 0v1a1 1 0 01-2 0V7zm1 4a1 1 0 100 2h.01a1 1 0 000-2H10z"
                    clip-rule="evenodd" />
            </svg>
        </div> -->
    </nav>
</template>