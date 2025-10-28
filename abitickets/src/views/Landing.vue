<template>
  <AppLayout :show-header="false">
    <!-- Hero Section -->
    <div class="relative overflow-hidden rounded-3xl mb-12 sm:mb-20">
      <div class="absolute inset-0 bg-gradient-to-br from-cyber-blue/20 via-cyber-purple/20 to-cyber-pink/20"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-transparent via-cyber-blue/10 to-transparent animate-pulse"></div>
      
      <!-- Decorative Circles -->
      <div class="absolute top-10 sm:top-20 right-10 sm:right-20 w-32 sm:w-40 h-32 sm:h-40 bg-cyber-blue rounded-full opacity-20 blur-3xl animate-pulse"></div>
      <div class="absolute bottom-20 sm:bottom-32 left-10 sm:left-20 w-24 sm:w-32 h-24 sm:h-32 bg-cyber-purple rounded-full opacity-20 blur-3xl animate-pulse" style="animation-delay: 1s"></div>
      <div class="absolute top-1/2 left-1/2 w-20 sm:w-24 h-20 sm:h-24 bg-cyber-pink rounded-full opacity-20 blur-2xl"></div>
      
      <div class="relative z-10 max-w-5xl mx-auto text-center py-16 sm:py-24 lg:py-32 px-4">
        <div class="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-cyber-blue/10 border border-cyber-blue/30 backdrop-blur-sm mb-6 sm:mb-8">
          <Ticket class="text-cyber-blue" :size="20" />
          <span class="text-cyber-blue font-semibold text-sm sm:text-base">AbiTickets Platform</span>
        </div>
        
        <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight px-2">
          <span class="bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink bg-clip-text text-transparent">
            Ticket Management
          </span>
          <br />
          <span class="text-white">Reimagined</span>
        </h1>
        
        <p class="text-base sm:text-lg lg:text-xl text-gray-300 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4">
          Experience the future of support ticket management. Track, organize, and resolve tickets 
          with blazing speed using our cutting-edge platform.
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4">
          <router-link
            to="/signup"
            class="w-full sm:w-auto group relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-cyber-blue to-cyber-purple text-white rounded-xl font-bold text-base sm:text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-cyber-blue/50"
          >
            <span class="relative z-10">Get Started</span>
            <div class="absolute inset-0 bg-gradient-to-r from-cyber-purple to-cyber-pink opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </router-link>
          
          <router-link
            to="/login"
            class="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/5 backdrop-blur-sm border-2 border-cyber-blue/50 text-white rounded-xl font-bold text-base sm:text-lg hover:bg-white/10 hover:border-cyber-blue transition-all hover:scale-105"
          >
            Login
          </router-link>
        </div>
        
        <div class="flex flex-wrap justify-center gap-6 sm:gap-8 mt-12 sm:mt-16">
          <div v-for="stat in stats" :key="stat.label" class="text-center">
            <div class="text-2xl sm:text-3xl font-bold text-cyber-blue mb-1">{{ stat.value }}</div>
            <div class="text-xs sm:text-sm text-gray-400">{{ stat.label }}</div>
          </div>
        </div>
      </div>
      
      <!-- Wavy SVG Bottom -->
      <svg 
        class="absolute bottom-0 w-full h-16 sm:h-24" 
        viewBox="0 0 1440 120" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path d="M0,64 C360,20 720,100 1440,64 L1440,120 L0,120 Z" fill="#070b1f" opacity="0.8" />
        <path d="M0,80 C360,40 720,110 1440,80 L1440,120 L0,120 Z" fill="#070b1f" />
      </svg>
    </div>
    
    <!-- Features Section -->
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-20">
      <div
        v-for="feature in features"
        :key="feature.title"
        class="group relative bg-white/5 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-cyber-blue/50 transition-all hover:scale-105"
      >
        <div :class="`absolute inset-0 bg-gradient-to-br from-${feature.color}/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl`"></div>
        
        <div class="relative z-10">
          <div :class="`inline-flex items-center justify-center w-14 sm:w-16 h-14 sm:h-16 rounded-xl bg-${feature.color}/10 border border-${feature.color}/30 mb-4 sm:mb-6 group-hover:scale-110 transition-transform`">
            <component :is="feature.icon" :class="`text-${feature.color}`" :size="28" />
          </div>
          
          <h3 class="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">{{ feature.title }}</h3>
          <p class="text-gray-400 leading-relaxed text-sm sm:text-base">{{ feature.desc }}</p>
        </div>
      </div>
    </div>
    
    <!-- CTA Section -->
    <div class="relative overflow-hidden rounded-3xl p-8 sm:p-12 mb-12 sm:mb-20">
      <div class="absolute inset-0 bg-gradient-to-r from-cyber-blue/20 via-cyber-purple/20 to-cyber-pink/20"></div>
      <div class="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-cyber-blue/30 rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-cyber-purple/30 rounded-full blur-3xl"></div>
      
      <div class="relative z-10 text-center max-w-3xl mx-auto">
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
          Ready to Transform Your Support?
        </h2>
        <p class="text-lg sm:text-xl text-gray-300 mb-6 sm:mb-8">
          Join thousands of teams already using AbiTickets to deliver exceptional customer experiences.
        </p>
        <router-link
          to="/signup"
          class="inline-block px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-cyber-blue to-cyber-purple text-white rounded-xl font-bold text-base sm:text-lg hover:scale-105 hover:shadow-2xl hover:shadow-cyber-blue/50 transition-all"
        >
          Start Free Today
        </router-link>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import AppLayout from '../components/AppLayout.vue';
import { Ticket, Zap, Shield, Users } from 'lucide-vue-next';

const stats = [
  { label: 'Active Users', value: '10K+' },
  { label: 'Tickets Resolved', value: '50K+' },
  { label: 'Response Time', value: '<2hrs' }
];

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    desc: 'Process and resolve tickets at incredible speed with our optimized workflow engine.',
    color: 'cyber-blue'
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    desc: 'Enterprise-grade security ensures your data stays protected and confidential.',
    color: 'cyber-purple'
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    desc: 'Work seamlessly with your team to deliver outstanding customer support.',
    color: 'cyber-pink'
  }
];
</script>