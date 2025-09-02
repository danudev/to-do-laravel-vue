<!-- Template berisi struktur HTML komponen Vue -->
<template>
  <!-- Container utama dengan background abu-abu dan padding vertikal -->
  <div class="min-h-screen bg-gray-50 py-8">
    <!-- Wrapper dengan max width dan center alignment -->
    <div class="container mx-auto px-4 max-w-4xl">
      <!-- Header dengan user info dan logout -->
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-gray-800">Vue Laravel Tasks</h1>
        <div class="flex items-center space-x-4">
          <span class="text-gray-600">Welcome, {{ user?.name }}</span>
          <button
            @click="$emit('logout')"
            class="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded text-sm"
          >
            Logout
          </button>
        </div>
      </div>
      
      <!-- Form untuk menambah todo baru -->
      <div class="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 class="text-xl font-semibold mb-4">Add New Task</h2>
        <!-- @submit.prevent mencegah page reload, enctype untuk upload file -->
        <form @submit.prevent="addTodo" enctype="multipart/form-data">
          <!-- Input untuk judul todo -->
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">
              Title
            </label>
            <!-- v-model untuk two-way data binding dengan newTodo.title -->
            <input
              v-model="newTodo.title"
              type="text"
              required
              class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter task title"
            />
          </div>
          
          <!-- Textarea untuk deskripsi todo -->
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">
              Description
            </label>
            <!-- v-model binding ke newTodo.description -->
            <textarea
              v-model="newTodo.description"
              class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              rows="3"
              placeholder="Enter task description"
            ></textarea>
          </div>
          
          <!-- Section untuk upload gambar -->
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2">
              Image
            </label>
            
            <!-- Custom file input yang di-hide, diganti dengan button -->
            <div class="relative">
              <!-- Input file asli yang disembunyikan -->
              <input
                ref="fileInput"
                @change="handleImageUpload"
                type="file"
                accept="image/*"
                class="hidden"
              />
              <!-- Button custom untuk trigger file input -->
              <button
                @click="$refs.fileInput.click()"
                type="button"
                class="bg-gray-100 hover:bg-gray-200 border-2 border-dashed border-gray-300 rounded-lg p-4 w-full text-center transition-colors duration-200"
              >
                <!-- Area upload jika belum ada preview gambar -->
                <div v-if="!imagePreview" class="text-gray-500">
                  <!-- Icon upload -->
                  <svg class="mx-auto h-12 w-12 mb-2" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  <p class="text-sm">
                    <span class="font-semibold text-blue-600">Click to upload</span> or drag and drop
                  </p>
                  <p class="text-xs">PNG, JPG, GIF up to 2MB</p>
                </div>
                
                <!-- Area preview gambar jika sudah dipilih -->
                <div v-else class="relative">
                  <!-- Preview gambar yang dipilih -->
                  <img
                    :src="imagePreview"
                    alt="Preview"
                    class="max-w-full max-h-48 mx-auto rounded-lg"
                  />
                  <!-- Button untuk menghapus gambar yang dipilih -->
                  <button
                    @click.stop="removeImage"
                    type="button"
                    class="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 shadow-lg"
                  >
                    <!-- Icon X untuk close -->
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  <!-- Nama file yang dipilih -->
                  <p class="text-xs text-gray-500 mt-2">{{ selectedFileName }}</p>
                </div>
              </button>
            </div>
          </div>
          
          <!-- Button submit form -->
          <button
            type="submit"
            :disabled="loading"
            class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
          >
            <!-- Text berubah dinamis berdasarkan status loading -->
            {{ loading ? 'Adding...' : 'Add Task' }}
          </button>
        </form>
      </div>
      
      <!-- Daftar semua todo -->
      <div class="space-y-4">
        <!-- Loop untuk setiap todo dalam array todos -->
        <div
          v-for="todo in todos"
          :key="todo.id"
          class="bg-white p-6 rounded-lg shadow-md"
        >
          <!-- Mode normal (view) -->
          <div v-if="!todo.isEditing" class="flex items-start justify-between">
            <!-- Konten utama todo -->
            <div class="flex-1">
              <!-- Checkbox dan title -->
              <div class="flex items-center mb-2">
                <!-- Checkbox untuk toggle status completed -->
                <input
                  type="checkbox"
                  :checked="todo.completed"
                  @change="toggleTodo(todo)"
                  class="mr-3 h-4 w-4 text-blue-600"
                />
                <!-- Title dengan conditional class untuk strikethrough jika completed -->
                <h3 :class="['text-lg font-semibold', todo.completed ? 'line-through text-gray-500' : 'text-gray-800']">
                  {{ todo.title }}
                </h3>
              </div>
              
              <!-- Description (ditampilkan jika ada) -->
              <p v-if="todo.description" :class="['text-gray-600 mb-3', todo.completed ? 'line-through' : '']">
                {{ todo.description }}
              </p>
              
              <!-- Gambar atau keterangan no image -->
              <div class="mb-3">
                <div v-if="todo.image_path">
                  <img
                    :src="`/storage/${todo.image_path}`"
                    :alt="todo.title"
                    class="max-w-xs h-auto rounded"
                  />
                </div>
                <div v-else class="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <svg class="mx-auto h-8 w-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p class="text-sm text-gray-500">No image</p>
                </div>
              </div>
              
              <!-- Tanggal pembuatan -->
              <small class="text-gray-400">
                Created: {{ formatDate(todo.created_at) }}
              </small>
            </div>
            
            <!-- Buttons untuk edit dan delete todo -->
            <div class="ml-4 flex space-x-2">
              <button
                @click="startEdit(todo)"
                class="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-1 px-3 rounded text-sm"
              >
                Edit
              </button>
              <button
                @click="deleteTodo(todo.id)"
                class="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded text-sm"
              >
                Delete
              </button>
            </div>
          </div>
          
          <!-- Mode edit -->
          <div v-else>
            <form @submit.prevent="updateTodo(todo)" enctype="multipart/form-data">
              <!-- Input untuk edit title -->
              <div class="mb-4">
                <label class="block text-gray-700 text-sm font-bold mb-2">
                  Title
                </label>
                <input
                  v-model="todo.editTitle"
                  type="text"
                  required
                  class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  placeholder="Enter task title"
                />
              </div>
              
              <!-- Textarea untuk edit description -->
              <div class="mb-4">
                <label class="block text-gray-700 text-sm font-bold mb-2">
                  Description
                </label>
                <textarea
                  v-model="todo.editDescription"
                  class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  rows="3"
                  placeholder="Enter task description"
                ></textarea>
              </div>
              
              <!-- Section untuk edit gambar -->
              <div class="mb-4">
                <label class="block text-gray-700 text-sm font-bold mb-2">
                  Image
                </label>
                
                <!-- Tampilkan gambar saat ini jika ada -->
                <div v-if="todo.image_path && !todo.editImagePreview" class="mb-3">
                  <img
                    :src="`/storage/${todo.image_path}`"
                    :alt="todo.title"
                    class="max-w-xs h-auto rounded mb-2"
                  />
                  <p class="text-xs text-gray-500 mb-2">Current image</p>
                </div>
                
                <!-- Custom file input untuk edit -->
                <div class="relative">
                  <!-- Input file hidden untuk edit -->
                  <input
                    :ref="`editFileInput_${todo.id}`"
                    @change="handleEditImageUpload($event, todo)"
                    type="file"
                    accept="image/*"
                    class="hidden"
                  />
                  <!-- Button custom untuk trigger file input edit -->
                  <button
                    @click="$refs[`editFileInput_${todo.id}`][0].click()"
                    type="button"
                    class="bg-gray-100 hover:bg-gray-200 border-2 border-dashed border-gray-300 rounded-lg p-4 w-full text-center transition-colors duration-200"
                  >
                    <!-- Area upload jika belum ada preview gambar edit -->
                    <div v-if="!todo.editImagePreview" class="text-gray-500">
                      <!-- Icon upload -->
                      <svg class="mx-auto h-8 w-8 mb-2" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                      <p class="text-sm">
                        <span class="font-semibold text-blue-600">Click to change image</span>
                      </p>
                      <p class="text-xs">PNG, JPG, GIF up to 2MB</p>
                    </div>
                    
                    <!-- Area preview gambar edit jika sudah dipilih -->
                    <div v-else class="relative">
                      <!-- Preview gambar edit yang dipilih -->
                      <img
                        :src="todo.editImagePreview"
                        alt="Preview"
                        class="max-w-full max-h-48 mx-auto rounded-lg"
                      />
                      <!-- Button untuk menghapus gambar edit yang dipilih -->
                      <button
                        @click.stop="removeEditImage(todo)"
                        type="button"
                        class="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 shadow-lg"
                      >
                        <!-- Icon X untuk close -->
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                      <!-- Nama file edit yang dipilih -->
                      <p class="text-xs text-gray-500 mt-2">{{ todo.editSelectedFileName }}</p>
                    </div>
                  </button>
                </div>
                
                <!-- Option untuk menghapus gambar saat ini -->
                <div v-if="todo.image_path" class="mt-2">
                  <label class="flex items-center">
                    <input
                      v-model="todo.removeCurrentImage"
                      type="checkbox"
                      class="mr-2"
                    />
                    <span class="text-sm text-gray-600">Remove current image</span>
                  </label>
                </div>
              </div>
              
              <!-- Buttons untuk save dan cancel -->
              <div class="flex space-x-2 mt-4">
                <button
                  type="submit"
                  :disabled="updating"
                  class="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded text-sm disabled:opacity-50"
                >
                  {{ updating ? 'Saving...' : 'Save' }}
                </button>
                <button
                  @click="cancelEdit(todo)"
                  type="button"
                  class="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded text-sm cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
        
        <!-- Pesan jika belum ada todo -->
        <div v-if="todos.length === 0" class="text-center py-8">
          <p class="text-gray-500 text-lg">No tasks yet. Add your first task above!</p>
        </div>
      </div>
    </div>
  </div>
</template>

<!-- Script berisi logika JavaScript komponen Vue -->
<script>
import { getApiUrl } from '../config/api'
import { ErrorHandler } from '../services/errorHandler'

export default {
  // Nama komponen
  name: 'TodoApp',
  
  // Props dari parent component
  props: {
    user: {
      type: Object,
      required: true
    }
  },
  
  // Events yang bisa di-emit ke parent
  emits: ['logout'],
  
  // Data reaktif komponen - akan trigger re-render ketika berubah
  data() {
    return {
      todos: [],              // Array untuk menyimpan semua todo
      newTodo: {             // Object untuk todo yang sedang dibuat
        title: '',
        description: '',
        image: null
      },
      imagePreview: null,    // URL untuk preview gambar yang dipilih
      selectedFileName: '',  // Nama file gambar yang dipilih
      loading: false,        // Status loading saat submit form
      updating: false        // Status loading saat update todo
    }
  },
  
  // Lifecycle hook - dipanggil setelah komponen di-mount ke DOM
  mounted() {
    this.fetchTodos()  // Ambil data todos dari API saat komponen pertama kali dimuat
  },
  
  // Methods berisi semua function/method yang dapat dipanggil
  methods: {
    // Method untuk mengambil semua todos dari API
    async fetchTodos() {
      try {
        // GET request ke Laravel API endpoint
        const response = await axios.get(getApiUrl('todos'))
        // Update data todos dengan response dari API
        // Handle both array data and Resource collection
        this.todos = response.data.data || response.data
      } catch (error) {
        console.error('Error fetching todos:', error)
      }
    },
    
    // Method untuk menambah todo baru
    async addTodo() {
      // Set loading state ke true
      this.loading = true
      
      try {
        // Buat FormData untuk mengirim data termasuk file upload
        const formData = new FormData()
        formData.append('title', this.newTodo.title)
        formData.append('description', this.newTodo.description)
        
        // Tambahkan file gambar jika ada
        if (this.newTodo.image) {
          formData.append('image', this.newTodo.image)
        }
        
        // POST request ke API dengan FormData
        const response = await axios.post(getApiUrl('todos'), formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        })
        
        // Tambahkan todo baru ke awal array (unshift = add ke depan)
        const newTodo = response.data.data || response.data
        this.todos.unshift(newTodo)
        // Reset form ke kondisi awal
        this.resetForm()
      } catch (error) {
        console.error('Error adding todo:', error)
      } finally {
        // Set loading kembali ke false (selalu dijalankan)
        this.loading = false
      }
    },
    
    // Method untuk toggle status completed todo
    async toggleTodo(todo) {
      try {
        // PUT request untuk update todo dengan status completed yang dibalik
        const response = await axios.put(`${getApiUrl('todos')}/${todo.id}`, {
          title: todo.title,
          description: todo.description,
          completed: !todo.completed  // Toggle completed status
        })
        
        // Cari index todo dalam array dan update dengan data terbaru
        const index = this.todos.findIndex(t => t.id === todo.id)
        const updatedTodo = response.data.data || response.data
        this.todos[index] = updatedTodo
      } catch (error) {
        console.error('Error updating todo:', error)
      }
    },
    
    // Method untuk menghapus todo
    async deleteTodo(id) {
      // Konfirmasi sebelum menghapus
      if (!confirm('Are you sure you want to delete this task?')) {
        return
      }
      
      try {
        // DELETE request ke API
        await axios.delete(`${getApiUrl('todos')}/${id}`)
        // Filter array todos untuk menghapus todo yang dihapus
        this.todos = this.todos.filter(todo => todo.id !== id)
      } catch (error) {
        console.error('Error deleting todo:', error)
      }
    },
    
    // Method untuk handle upload gambar
    handleImageUpload(event) {
      // Ambil file pertama dari input file
      const file = event.target.files[0]
      if (file) {
        // Validasi ukuran file maksimal 2MB
        if (file.size > 2 * 1024 * 1024) {
          alert('File size must be less than 2MB')
          return
        }
        
        // Validasi tipe file yang diizinkan
        const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif']
        if (!allowedTypes.includes(file.type)) {
          alert('Please select a valid image file (JPEG, PNG, JPG, GIF)')
          return
        }
        
        // Simpan file dan nama file
        this.newTodo.image = file
        this.selectedFileName = file.name
        
        // Buat preview gambar menggunakan FileReader API
        const reader = new FileReader()
        reader.onload = (e) => {
          // Set imagePreview dengan data URL hasil baca file
          this.imagePreview = e.target.result
        }
        // Baca file sebagai data URL (base64)
        reader.readAsDataURL(file)
      }
    },
    
    // Method untuk menghapus gambar yang dipilih
    removeImage() {
      // Reset semua data terkait gambar
      this.newTodo.image = null
      this.imagePreview = null
      this.selectedFileName = ''
      // Reset input file jika ada referensi ke DOM
      if (this.$refs.fileInput) {
        this.$refs.fileInput.value = ''
      }
    },
    
    // Method untuk reset form ke kondisi awal
    resetForm() {
      // Reset object newTodo
      this.newTodo = {
        title: '',
        description: '',
        image: null
      }
      // Reset preview dan nama file
      this.imagePreview = null
      this.selectedFileName = ''
      // Reset file input DOM
      if (this.$refs.fileInput) {
        this.$refs.fileInput.value = ''
      }
    },
    
    // Method untuk memulai mode edit
    startEdit(todo) {
      // Set flag editing dan copy nilai saat ini ke field edit
      todo.isEditing = true
      todo.editTitle = todo.title
      todo.editDescription = todo.description
      // Initialize image edit properties
      todo.editImage = null
      todo.editImagePreview = null
      todo.editSelectedFileName = ''
      todo.removeCurrentImage = false
    },
    
    // Method untuk membatalkan edit
    cancelEdit(todo) {
      // Reset flag editing dan hapus field edit
      todo.isEditing = false
      delete todo.editTitle
      delete todo.editDescription
      // Clean up edit image properties
      delete todo.editImage
      delete todo.editImagePreview
      delete todo.editSelectedFileName
      delete todo.removeCurrentImage
    },
    
    // Method untuk update todo
    async updateTodo(todo) {
      // Cegah multiple submissions
      if (this.updating) {
        return
      }
      
      console.log('updateTodo called for todo:', todo.id)
      this.updating = true
      
      try {
        const formData = new FormData()
        formData.append('title', todo.editTitle)
        formData.append('description', todo.editDescription || '')
        formData.append('completed', todo.completed ? '1' : '0')
        
        // Tambahkan gambar baru jika ada
        if (todo.editImage) {
          formData.append('image', todo.editImage)
        }
        
        // Tambahkan flag untuk menghapus gambar saat ini
        if (todo.removeCurrentImage) {
          formData.append('remove_image', '1')
        }
        
        // Laravel method spoofing untuk PUT
        formData.append('_method', 'PUT')
        
        const response = await axios.post(`${getApiUrl('todos')}/${todo.id}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            'X-Requested-With': 'XMLHttpRequest',
          }
        })
        
        // Update todo dengan data terbaru dari response
        const index = this.todos.findIndex(t => t.id === todo.id)
        if (index !== -1) {
          const updatedTodo = response.data.data || response.data
          this.todos[index] = updatedTodo
        }
        
        // Keluar dari mode edit
        this.cancelEdit(todo)
      } catch (error) {
        console.error('Error updating todo:', error)
        alert('Error updating todo: ' + (error.response?.data?.message || error.message))
      } finally {
        this.updating = false
      }
    },
    
    // Method untuk handle upload gambar pada mode edit
    handleEditImageUpload(event, todo) {
      // Ambil file pertama dari input file
      const file = event.target.files[0]
      if (file) {
        // Validasi ukuran file maksimal 2MB
        if (file.size > 2 * 1024 * 1024) {
          alert('File size must be less than 2MB')
          return
        }
        
        // Validasi tipe file yang diizinkan
        const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif']
        if (!allowedTypes.includes(file.type)) {
          alert('Please select a valid image file (JPEG, PNG, JPG, GIF)')
          return
        }
        
        // Simpan file dan nama file untuk todo yang sedang diedit
        todo.editImage = file
        todo.editSelectedFileName = file.name
        
        // Buat preview gambar menggunakan FileReader API
        const reader = new FileReader()
        reader.onload = (e) => {
          // Set editImagePreview dengan data URL hasil baca file
          todo.editImagePreview = e.target.result
        }
        // Baca file sebagai data URL (base64)
        reader.readAsDataURL(file)
      }
    },
    
    // Method untuk menghapus gambar edit yang dipilih
    removeEditImage(todo) {
      // Reset semua data terkait gambar edit
      todo.editImage = null
      todo.editImagePreview = null
      todo.editSelectedFileName = ''
      // Reset input file jika ada referensi ke DOM
      const fileInput = this.$refs[`editFileInput_${todo.id}`]
      if (fileInput && fileInput[0]) {
        fileInput[0].value = ''
      }
    },
    
    // Method untuk format tanggal menjadi format yang mudah dibaca
    formatDate(dateString) {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  }
}
</script>