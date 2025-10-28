<template>
  <ProtectedRoute>
    <AppLayout>
      <ToastNotification
        v-if="toast"
        :message="toast.message"
        :type="toast.type"
        @close="toast = null"
      />

      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div>
          <div class="flex items-center gap-3 mb-3">
            <div class="w-2 h-2 bg-cyber-blue rounded-full animate-pulse"></div>
            <p class="text-gray-400 text-xs sm:text-sm uppercase tracking-wider">Ticket Management</p>
          </div>
          <h1 class="text-4xl sm:text-5xl font-bold mb-3">
            <span class="bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">
              Your Tickets
            </span>
          </h1>
          <p class="text-gray-400 text-base sm:text-lg">Create, manage, and track all your support tickets</p>
        </div>

        <button
          @click="openModal()"
          class="group relative px-5 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-cyber-blue to-cyber-purple text-white rounded-xl font-bold overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-cyber-blue/50 text-sm sm:text-base"
        >
          <span class="relative z-10 flex items-center gap-2">
            <Plus :size="20" />
            New Ticket
          </span>
          <div class="absolute inset-0 bg-gradient-to-r from-cyber-purple to-cyber-pink opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </button>
      </div>

      <!-- Search and Filter -->
      <div class="flex flex-col md:flex-row gap-4 mb-6 sm:mb-8">
        <div class="flex-1 relative">
          <Search class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" :size="20" />
          <input
            v-model="searchTerm"
            type="text"
            placeholder="Search tickets..."
            class="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyber-blue/50 transition-all text-sm sm:text-base"
          />
        </div>

        <div class="relative">
          <Filter class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" :size="20" />
          <select
            v-model="filterStatus"
            class="pl-12 pr-8 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyber-blue/50 transition-all appearance-none cursor-pointer text-sm sm:text-base"
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      <!-- Tickets Grid -->
      <div v-if="filteredTickets.length === 0" class="text-center py-12 sm:py-20 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10">
        <div class="inline-flex items-center justify-center w-16 sm:w-20 h-16 sm:h-20 rounded-2xl bg-cyber-blue/10 border border-cyber-blue/30 mb-4 sm:mb-6">
          <TicketIcon class="text-cyber-blue" :size="36" />
        </div>
        <h3 class="text-xl sm:text-2xl font-bold text-white mb-3">
          {{ searchTerm || filterStatus !== 'all' ? 'No tickets found' : 'No tickets yet' }}
        </h3>
        <p class="text-gray-400 mb-6 sm:mb-8 max-w-md mx-auto text-sm sm:text-base px-4">
          {{ searchTerm || filterStatus !== 'all'
            ? 'Try adjusting your search or filter criteria'
            : 'Create your first ticket to start tracking issues and requests' }}
        </p>
        <button
          v-if="!searchTerm && filterStatus === 'all'"
          @click="openModal()"
          class="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-cyber-blue to-cyber-purple text-white rounded-xl font-semibold hover:scale-105 hover:shadow-xl hover:shadow-cyber-blue/50 transition-all text-sm sm:text-base"
        >
          <Plus :size="20" />
          Create Your First Ticket
        </button>
      </div>

      <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div
          v-for="ticket in filteredTickets"
          :key="ticket.id"
          class="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-5 sm:p-6 border border-white/10 hover:border-cyber-blue/50 transition-all hover:scale-105"
        >
          <div class="absolute -inset-0.5 bg-cyber-blue/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity"></div>

          <div class="relative z-10">
            <div class="flex items-start justify-between mb-4">
              <div class="flex items-center gap-2">
                <div :class="[
                  'w-2 h-2 rounded-full',
                  getStatusColor(ticket.status).dot
                ]"></div>
                <span :class="[
                  'px-2 sm:px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide',
                  getStatusColor(ticket.status).bg,
                  getStatusColor(ticket.status).text,
                  'border',
                  getStatusColor(ticket.status).border
                ]">
                  {{ ticket.status.replace('_', ' ') }}
                </span>
              </div>
              
              <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  @click="openModal(ticket)"
                  class="p-2 bg-cyber-blue/10 hover:bg-cyber-blue/20 border border-cyber-blue/30 text-cyber-blue rounded-lg transition-all hover:scale-110"
                >
                  <Edit2 :size="16" />
                </button>
                <button
                  @click="handleDelete(ticket.id)"
                  class="p-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 rounded-lg transition-all hover:scale-110"
                >
                  <Trash2 :size="16" />
                </button>
              </div>
            </div>

            <h3 class="text-lg sm:text-xl font-bold text-white mb-3 line-clamp-2">
              {{ ticket.title }}
            </h3>

            <p v-if="ticket.description" class="text-gray-400 text-sm mb-4 line-clamp-3">
              {{ ticket.description }}
            </p>

            <div class="flex items-center justify-between pt-4 border-t border-white/5">
              <div class="flex items-center gap-2">
                <span class="text-xs text-gray-500">Priority:</span>
                <span :class="['text-xs font-semibold uppercase', getPriorityColor(ticket.priority)]">
                  {{ ticket.priority }}
                </span>
              </div>
              <span class="text-xs text-gray-500">
                {{ new Date(ticket.createdAt).toLocaleDateString() }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal -->
      <Teleport to="body">
        <Transition name="fade">
          <div
            v-if="showModal"
            class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            @click.self="closeModal"
          >
            <div class="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-cyber-dark/95 backdrop-blur-xl rounded-3xl border border-cyber-blue/30 shadow-2xl">
              <div class="absolute -inset-1 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-3xl opacity-30 blur-2xl"></div>

              <div class="relative z-10 p-6 sm:p-8">
                <div class="flex items-center justify-between mb-6 sm:mb-8">
                  <div>
                    <h2 class="text-2xl sm:text-3xl font-bold text-white mb-2">
                      {{ editingTicket ? 'Edit Ticket' : 'Create New Ticket' }}
                    </h2>
                    <p class="text-gray-400 text-sm sm:text-base">
                      {{ editingTicket ? 'Update ticket details below' : 'Fill in the details to create a new ticket' }}
                    </p>
                  </div>
                  <button
                    @click="closeModal"
                    class="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-white"
                  >
                    <X :size="24" />
                  </button>
                </div>

                <form @submit.prevent="handleSubmit" class="space-y-5 sm:space-y-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">
                      Title <span class="text-red-400">*</span>
                    </label>
                    <input
                      v-model="formData.title"
                      type="text"
                      :class="[
                        'w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyber-blue/50 transition-all',
                        errors.title ? 'border-red-500/50' : 'border-white/10'
                      ]"
                      placeholder="Enter ticket title"
                    />
                    <div v-if="errors.title" class="flex items-center gap-2 mt-2 text-red-400 text-sm">
                      <AlertCircle :size="16" />
                      <span>{{ errors.title }}</span>
                    </div>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Description</label>
                    <textarea
                      v-model="formData.description"
                      rows="4"
                      :class="[
                        'w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyber-blue/50 transition-all resize-none',
                        errors.description ? 'border-red-500/50' : 'border-white/10'
                      ]"
                      placeholder="Provide details about the ticket (optional)"
                    ></textarea>
                    <div v-if="errors.description" class="flex items-center gap-2 mt-2 text-red-400 text-sm">
                      <AlertCircle :size="16" />
                      <span>{{ errors.description }}</span>
                    </div>
                    <p class="text-xs text-gray-500 mt-2">
                      {{ formData.description.length }}/500 characters
                    </p>
                  </div>

                  <div class="grid md:grid-cols-2 gap-5 sm:gap-6">
                    <div>
                      <label class="block text-sm font-medium text-gray-300 mb-2">
                        Status <span class="text-red-400">*</span>
                      </label>
                      <select
                        v-model="formData.status"
                        :class="[
                          'w-full px-4 py-3 bg-white/5 border rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyber-blue/50 transition-all appearance-none cursor-pointer',
                          errors.status ? 'border-red-500/50' : 'border-white/10'
                        ]"
                      >
                        <option value="open">Open</option>
                        <option value="in_progress">In Progress</option>
                        <option value="closed">Closed</option>
                      </select>
                      <div v-if="errors.status" class="flex items-center gap-2 mt-2 text-red-400 text-sm">
                        <AlertCircle :size="16" />
                        <span>{{ errors.status }}</span>
                      </div>
                    </div>

                    <div>
                      <label class="block text-sm font-medium text-gray-300 mb-2">Priority</label>
                      <select
                        v-model="formData.priority"
                        class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyber-blue/50 transition-all appearance-none cursor-pointer"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                  </div>

                  <div class="flex gap-4 pt-4">
                    <button
                      type="button"
                      @click="closeModal"
                      class="flex-1 px-5 sm:px-6 py-2.5 sm:py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-semibold transition-all text-sm sm:text-base"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      class="flex-1 px-5 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-cyber-blue to-cyber-purple text-white rounded-xl font-semibold hover:scale-105 hover:shadow-xl hover:shadow-cyber-blue/50 transition-all text-sm sm:text-base"
                    >
                      {{ editingTicket ? 'Update Ticket' : 'Create Ticket' }}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </Transition>
      </Teleport>
    </AppLayout>
  </ProtectedRoute>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import AppLayout from '../components/AppLayout.vue';
import ProtectedRoute from '../components/ProtectedRoute.vue';
import ToastNotification from '../components/ToastNotification.vue';
import { Plus, Edit2, Trash2, X, Ticket as TicketIcon, Search, Filter, AlertCircle } from 'lucide-vue-next';
import { validateTicketForm } from '../utils/validation';

const tickets = ref([]);
const showModal = ref(false);
const editingTicket = ref(null);
const searchTerm = ref('');
const filterStatus = ref('all');
const toast = ref(null);

const formData = ref({
  title: '',
  description: '',
  status: 'open',
  priority: 'medium'
});
const errors = ref({});

const filteredTickets = computed(() => {
  let filtered = [...tickets.value];

  if (filterStatus.value !== 'all') {
    filtered = filtered.filter(t => t.status === filterStatus.value);
  }

  if (searchTerm.value) {
    filtered = filtered.filter(t =>
      t.title.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      t.description?.toLowerCase().includes(searchTerm.value.toLowerCase())
    );
  }

  return filtered;
});

const getStatusColor = (status) => {
  const colors = {
    open: { bg: 'bg-green-400/20', text: 'text-green-300', border: 'border-green-400/30', dot: 'bg-green-400' },
    in_progress: { bg: 'bg-amber-400/20', text: 'text-amber-300', border: 'border-amber-400/30', dot: 'bg-amber-400' },
    closed: { bg: 'bg-gray-400/20', text: 'text-gray-300', border: 'border-gray-400/30', dot: 'bg-gray-400' }
  };
  return colors[status] || colors.closed;
};

const getPriorityColor = (priority) => {
  const colors = { high: 'text-red-400', medium: 'text-amber-400', low: 'text-green-400' };
  return colors[priority] || 'text-gray-400';
};

const loadTickets = () => {
  const storedTickets = localStorage.getItem('abitickets_tickets');
  tickets.value = storedTickets ? JSON.parse(storedTickets) : [];
};

const openModal = (ticket = null) => {
  if (ticket) {
    editingTicket.value = ticket;
    formData.value = {
      title: ticket.title,
      description: ticket.description || '',
      status: ticket.status,
      priority: ticket.priority || 'medium'
};
} else {
editingTicket.value = null;
formData.value = { title: '', description: '', status: 'open', priority: 'medium' };
}
errors.value = {};
showModal.value = true;
};
const closeModal = () => {
showModal.value = false;
editingTicket.value = null;
formData.value = { title: '', description: '', status: 'open', priority: 'medium' };
errors.value = {};
};
const handleSubmit = () => {
errors.value = {};
const validation = validateTicketForm(formData.value.title, formData.value.status, formData.value.description);
if (!validation.valid) {
errors.value = validation.errors;
return;
}
const storedTickets = JSON.parse(localStorage.getItem('abitickets_tickets') || '[]');
if (editingTicket.value) {
const updatedTickets = storedTickets.map(t =>
t.id === editingTicket.value.id
? { ...formData.value, id: t.id, createdAt: t.createdAt, updatedAt: new Date().toISOString() }
: t
);
localStorage.setItem('abitickets_tickets', JSON.stringify(updatedTickets));
toast.value = { message: 'Ticket updated successfully!', type: 'success' };
} else {
const newTicket = {
...formData.value,
id: Date.now(),
createdAt: new Date().toISOString(),
updatedAt: new Date().toISOString()
};
storedTickets.push(newTicket);
localStorage.setItem('abitickets_tickets', JSON.stringify(storedTickets));
toast.value = { message: 'Ticket created successfully!', type: 'success' };
}
loadTickets();
closeModal();
};
const handleDelete = (id) => {
if (!confirm('Are you sure you want to delete this ticket? This action cannot be undone.')) {
return;
}
const storedTickets = JSON.parse(localStorage.getItem('abitickets_tickets') || '[]');
const updatedTickets = storedTickets.filter(t => t.id !== id);
localStorage.setItem('abitickets_tickets', JSON.stringify(updatedTickets));
loadTickets();
toast.value = { message: 'Ticket deleted successfully!', type: 'success' };
};
onMounted(() => {
loadTickets();
});
</script>
<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
