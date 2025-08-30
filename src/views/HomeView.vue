<template>
  <div class="w-full h-full text-white">
    <section
      class="relative bg-cover bg-center min-h-screen flex flex-col justify-center text-white bg-[url('@/assets/Hero-section.png')]">
      <!-- nav bar -->
      <header class="absolute top-8 left-0 w-full bg-transparent">
        <nav class="mx-auto flex justify-between gap-1 items-center py-6 px-6">
          <div class="relative left-[7em] text-2xl font-bold">Logo</div>
          <ul class="relative left-[10em] flex space-x-6 gap-8">
            <li><a href="#about" class="hover:text-gray-200">About</a></li>
            <li><a href="#services" class="hover:text-gray-200">Services</a></li>
            <li><a href="#technologies" class="hover:text-gray-200">Technologies</a></li>
            <li><a href="#contact" class="hover:text-gray-200">Contact</a></li>
          </ul>
          <button @click="goToLogin" class="relative right-[14em] bg-white text-blue-600 px-4 py-1 rounded shadow hover:bg-gray-100 cursor-pointer">
            Login
          </button>
        </nav>
      </header>
      <!-- Hero Content -->
      <div class="top-[280px] left-[226px] w-[707px] h-[197px] px-30">
        <p class="block text-4xl font-semibold mb-4">
          Lorem Ipsum is simply dummy text of the printing and typesetting.
        </p>
        <p class="py-6 mt-5 mb-6 max-w-2xl mx-auto" style="color: #9ABFFF;">
          Our products are fully custom-made, built with the latest technologies and cloud-architecture.
        </p>
        <button
          class="inline-flex items-center gap-2 justify-between bg-white text-black font-extrabold px-6 py-3 rounded-full shadow hover:bg-gray-100">
          Get Started
          <span class="flex size-2.5">
            <img src="../assets/arrow-down-sign.jpg" alt="" />
            <img src="../assets/arrow-down-sign.jpg" alt="" />
          </span>
        </button>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="relative w-full min-h-[150vh] flex items-center bg-white overflow-hidden">
      <div class="container mx-auto grid grid-cols-2 gap-8 items-center relative px-12">

        <!-- Left Section with Images -->
        <div class="relative flex justify-center items-center">
          <!-- Top Decoration -->
          <img src="@/assets/up-about.png" alt="Decoration Top" class="absolute -top-28 left-235 w-80 opacity-100" />

          <!-- Main Image -->
          <img src="@/assets/left-about.png" alt="About Main" class="relative w-[1651px] right-10  size-150" />

          <!-- Bottom Decoration -->
          <img src="@/assets/down-about.png" alt="Decoration Bottom"
            class="absolute -bottom-35 left-255 w-80 opacity-100" />
        </div>

        <!-- Right Section (Text Content) -->
        <div class="relative z-20 text-left">
          <div class="flex items-center gap-3 text-[#0E77FF]">
            <!-- Icon -->
            <span class="inline-flex shrink-0 items-center justify-center w-7 h-7">
              <svg viewBox="0 0 20 20" class="block w-full h-full" fill="none" aria-hidden="true">
                <!-- outer light triangle -->
                <polygon points="2,2 2,22 22,12" fill="#0E77FF" opacity="0.12"></polygon>
                <!-- inner solid triangle -->
                <polygon points="5,6.5 5,17.5 15,12" fill="#0E77FF"></polygon>
              </svg>
            </span>

            <!-- Text -->
            <span class="font-semibold font-poppins text-[25px] w-[124px] h-[35px] top-[1600px] left-[1123px]">
              ABOUT US
            </span>
          </div>
          <div class="block py-2">
            <h2 class="text-4xl font-bold mt-2 mb-4 text-black">
              Great Digital Agency
            </h2>
          </div>
          <div class="block top-[1741px] left-[1080px] w-[500px] h-[90px] opacity-100">
            <p class="font-poppins font-normal text-[22px] text-black">
              Our products are fully custom-made, built with the latest
              technologies and cloud-architectures.
            </p>
          </div>
          <div class="block top-[1834px] left-[1080px] w-[440px] h-[150px] opacity-100 ">
            <p class="text-gray-600 leading-relaxed ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ex odio, turpis accumsan congue. Quisque
              blandit dui Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.
              In convallis porta mauris non aliquam.
            </p>
          </div>
          <button
            class="inline-flex items-center bg-white text-blue-600 border-[2px] border-blue-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-blue-600 hover:text-white transition">
            Get Started
            <span class="px-1">&raquo;</span>
          </button>
        </div>
      </div>
    </section>
    <!--Services Section-->
    <section id="services" class="relative w-full min-h-[150vh] py-20 bg-gray-50">
      <div class="container mx-auto grid grid-cols-2 gap-12 items-center px-30">

        <!-- Left Section -->
        <div class="text-left">
          <div class="flex items-center gap-2 text-blue-600 text-[25px] font-extrabold mb-4">
            <svg viewBox="0 0 20 20" class="block w-7 h-7" fill="none" aria-hidden="true">
              <!-- outer light triangle -->
              <polygon points="2,2 2,22 22,12" fill="#0E77FF" opacity="0.12"></polygon>
              <!-- inner solid triangle -->
              <polygon points="5,6.5 5,17.5 15,12" fill="#0E77FF"></polygon>
            </svg>
            <span>OUR SERVICES</span>
          </div>

          <p class="text-4xl font-black text-gray-900 mb-6">
            Transforming your ideas <br /> into Reality
          </p>

          <div class="flex flex-wrap gap-3 py-10">
            <button class="px-4 py-2 rounded-md bg-blue-100 text-blue-700 font-semibold">Web Development</button>
            <button class="px-4 py-2 rounded-md bg-blue-100 text-blue-700 font-semibold">Mobile Development</button>
            <button class="px-4 py-2 rounded-md bg-blue-600 text-white font-semibold">UI/UX Designing</button>
            <button class="px-4 py-2 rounded-md bg-blue-100 text-blue-700 font-semibold">Branding</button>
            <button class="px-4 py-2 rounded-md bg-blue-100 text-blue-700 font-semibold">Cloud Technology</button>
          </div>
        </div>

        <!-- Right Section -->
        <div class="relative h-screen">

          <!-- Blue Half Background -->
          <div class="absolute -top-30 right-0 w-1/2 h-full bg-[#0E77FF] l-3xl z-20 opacity-50"></div>
          <!-- Card -->
          <div class="relative bg-white shadow-xl rounded-2xl p-8 z-10">
            <div class="flex items-center gap-3 mb-4">
              <img src="@/assets/UI-UX.png" class="w-10 h-10" alt="">
              <h3 class="text-2xl font-bold text-gray-900 py-5">UI/UX Designing</h3>
            </div>

            <p class="text-gray-600 mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ex odio,
              turpis accumsan congue euismod blandit dui Pellentesque habitant.
            </p>

            <ul class="space-y-3 py-4">
              <li class="flex items-center gap-2 text-gray-700 py-2">
                <span class="w-5 h-5"><img src="@/assets/tick.png" alt=""></span>
                Lorem ipsum dolor sit amet, conse ctetur adipi scing elit.
              </li>
              <li class="flex items-center gap-2 text-gray-700 py-2">
                <span class="w-5 h-5"><img src="@/assets/tick.png" alt=""></span>
                Lorem ipsum dolor sit amet,
              </li>
              <li class="flex items-center gap-2 text-gray-700 py-2">
                <span class="w-5 h-5"><img src="@/assets/tick.png" alt=""></span>
                conse ctetur adipi scing elit.
              </li>
              <li class="flex items-center gap-2 text-gray-700 py-2">
                <span class="w-5 h-5"><img src="@/assets/tick.png" alt=""></span>
                Lorem ipsum dolor sit amet, conse ctetur
              </li>
            </ul>
          </div>
        </div>
      </div>
      <section class="relative grid grid-cols-2 overflow-hidden">
        <!-- Background Triangles -->
        <img src="@/assets/After-Services.png" class="relative bottom-20 w-[420px] h-[364px] right-20" alt="">

        <!-- Content -->
        <div class="relative z-10 max-w-3xl mx-auto text-center right-80 top-40">
          <h2 class="text-3xl font-bold text-gray-900">Core Technologies</h2>
          <p class="mt-4 text-gray-500 py-2">
            Lorem ipsum dolor sit amet, conse ctetur adipis scing elit. Aliq uam ex odio, is the turpis accu msan
            congue euisque blandit dui Pelle ntesque habitant.
          </p>

          <!-- Tabs -->
          <div class="mt-8 py-2 inline-flex bg-white rounded-full shadow-lg shadow-blue-300 border overflow-hidden">
            <button class="px-8 py-3 text-gray-600 hover:text-blue-600 border-r">Design</button>
            <button class="px-8 py-3 text-blue-600 font-medium border-r">Development</button>
            <button class="px-8 py-3 text-gray-600 hover:text-blue-600">Marketing</button>
          </div>
        </div>
      </section>
      <!--Tech icons -->
      <section id="technologies" class=" flex justify-center items-center py-12 bg-[#f8fbff]">
        <div class="max-w-5xl mx-auto grid grid-cols-6 gap-6 px-50 justify-center">
          <!-- Example Card -->
          <div
            class="flex items-center justify-center w-20 h-20 border border-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition cursor-pointer">
            <img src="@/assets/Tech-icons/React-icon.svg" alt="React" class="w-10 h-10">
          </div>

          <div
            class="flex items-center justify-center w-20 h-20 border border-blue-500 rounded-md bg-blue-500 text-white transition cursor-pointer">
            <img src="@/assets/Tech-icons/AWS.svg" alt="AWS" class="w-10 h-10 invert">
          </div>

          <div
            class="flex items-center justify-center w-20 h-20 border border-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition cursor-pointer">
            <img src="@/assets/Tech-icons/cloud.svg" alt="Google Cloud" class="w-10 h-10">
          </div>

          <div
            class="flex items-center justify-center w-20 h-20 border border-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition cursor-pointer">
            <img src="@/assets/Tech-icons/redux-logo.svg" alt="Redux" class="w-10 h-10">
          </div>

          <div
            class="flex items-center justify-center w-20 h-20 border border-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition cursor-pointer">
            <img src="@/assets/Tech-icons/js.svg" alt="JavaScript" class="w-10 h-10">
          </div>

          <div
            class="flex items-center justify-center w-20 h-20 border border-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition cursor-pointer">
            <img src="@/assets/Tech-icons/sf.svg" alt="Symfony" class="w-10 h-10">
          </div>

          <!-- Repeat for second row -->
          <div
            class="flex items-center justify-center w-20 h-20 border border-blue-500 rounded-md bg-blue-500 hover:bg-blue-500 hover:text-white transition cursor-pointer">
            <img src="@/assets/Tech-icons/AWS-blank.svg" alt="AWS" class="w-10 h-10">
          </div>

          <div
            class="flex items-center justify-center w-20 h-20 border border-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition cursor-pointer">
            <img src="@/assets/Tech-icons/sf.svg" alt="Symfony" class="w-10 h-10">
          </div>

          <div
            class="flex items-center justify-center w-20 h-20 border border-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition cursor-pointer">
            <img src="@/assets/Tech-icons/redux-logo.svg" alt="Redux" class="w-10 h-10">
          </div>

          <div
            class="flex items-center justify-center w-20 h-20 border border-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition cursor-pointer">
            <img src="@/assets/Tech-icons/nodejs.svg" alt="Node.js" class="w-10 h-10">
          </div>

          <div
            class="flex items-center justify-center w-20 h-20 border border-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition cursor-pointer">
            <img src="@/assets/Tech-icons/_Path_3.svg" alt="Firebase" class="w-10 h-10">
          </div>

          <div
            class="flex items-center justify-center w-20 h-20 border border-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition cursor-pointer">
            <img src="@/assets/Tech-icons/React-icon.svg" alt="React" class="w-10 h-10">
          </div>

          <div
            class="flex items-center justify-center w-20 h-20 border border-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition cursor-pointer">
            <img src="@/assets/Tech-icons/js.svg" alt="JavaScript" class="w-10 h-10">
          </div>
        </div>
      </section>

    </section>
      <img src="@/assets/Tech-icons/Path 37660.svg" class="relative left-50 bottom-20 w-30 h-30" alt="">
    <!--contact section-->
    <section id="contact" class="grid grid-cols-2 bg-white overflow-hidden">
      <div>
        <img src="@/assets/contact.png" class="relative -bottom-56 w-[574px] h-[389px]" alt="" />
        <img src="@/assets/contact-left.png" class="relative w-[920px] h-[220px] left-158" alt="">
      </div>
      <div class="w-full relative left-2 shadow-xl max-w-md bg-white p-6 rounded-lg">
      <!-- Heading -->
      <h2 class="text-2xl font-bold mb-6 text-black">Send Us message</h2>

      <!-- Form -->
      <form class="space-y-4">
        <!-- Email -->
        <div>
          <label class="block text-gray-700 mb-1">Your Email*</label>
          <input 
            type="email" 
            placeholder="Enter your email"
            class="w-full border-b text-black border-gray-400 focus:outline-none focus:border-black py-2"
          />
        </div>

        <!-- Name -->
        <div>
          <label class="block text-gray-700 mb-1">Your Name*</label>
          <input 
            type="text" 
            placeholder="Enter your name"
            class="w-full text-black border-b border-gray-400 focus:outline-none focus:border-black py-2"
          />
        </div>

        <!-- Phone -->
        <div>
          <label class="block text-gray-700 mb-1">Phone Number*</label>
          <input 
            type="tel" 
            placeholder="Enter phone number"
            class="w-full text-black border-b border-gray-400 focus:outline-none focus:border-black py-2"
          />
        </div>

        <!-- Subject -->
        <div>
          <label class="block text-gray-700 mb-1">Subject</label>
          <input 
            type="text" 
            placeholder="Enter subject"
            class="w-full text-black border-b border-gray-400 focus:outline-none focus:border-black py-2"
          />
        </div>

        <!-- Message -->
        <div>
          <label class="block text-gray-700 mb-1">Your Message</label>
          <textarea 
            placeholder="Write your message..."
            rows="3"
            class="w-full text-black border-b border-gray-400 focus:outline-none focus:border-black py-2 resize-none"
          ></textarea>
        </div>

        <!-- Checkbox -->
        <div class="flex items-center space-x-2 py-5 mt-4">
          <input 
            type="checkbox" 
            class="w-8 h-8 border-gray-400 rounded focus:ring-0"
          />
          <p class="text-sm text-gray-500 px-2">
            By sending this message, you confirm that you have read and agreed to our <a href="#" class="underline">privacy-policy</a>.
          </p>
        </div>

        <!-- Button -->
        <div class="mt-6">
          <button 
            type="submit" 
            class="w-[239px] bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-full flex items-center justify-center gap-2 transition-all duration-200"
          >
            Get Started <span class="relative bottom-0.75 text-2xl">»</span>
          </button>
        </div>
      </form>
    </div>
    </section>
    <!-- footer-->
    <footer class="bg-blue-600 text-white py-20 px-20 z-30 overflow-hidden">
      <div class=" grid grid-cols-4">
        <div class="relative top-10 opacity-80 w-[456px]">Lorem Finaldream rure dolor in reprehenderit in voluptate<br> velit esse cillum dolore e uis nostrud exercitation isi ut<br> aliquip ex ea commodo consequat.
        <span class="flex gap-3 py-2 w-[40px] h-[40px]">
          <img src="@/assets/footer/facebook.svg" alt="facebook-icon"/>
          <img src="@/assets/footer/twitter.svg" alt="twitter"/>
          <img src="@/assets/footer/instagram.svg" alt="instagram">
        </span>
        </div>
        <div class="relative left-[250px] leading-[2rem]">
          <p>Our Services</p>
          <div class="mt-2 h-0.5 w-12 bg-cyan-300/90"></div>
          <ul class="opacity-70">
            <li>Web Development</li>
            <li>Mobile Development</li>
            <li>Cloud Technologies</li>
            <li>UI UX Designs</li>
          </ul>
        </div>
        <div class="relative left-[180px] leading-[2rem]">
          <p>Our Links</p>
          <div class="mt-2 h-0.5 w-12 bg-cyan-300/90"></div>
          <ul class="opacity-70">
            <li>Terms & Condition</li>
            <li>Privacy Policy</li>
            <li>Imprint</li>
            <li>Legal</li>
          </ul>
        </div>
        <div class="relative left-[100px] leading-[2rem]">
          <p>Contact Us</p>
          <div class="mt-2 h-0.5 w-12 bg-cyan-300/90"></div>
          <ul class="opacity-70">
            <li class="flex gap-3"><img src="@/assets/footer/map.svg" alt=""/>Al. Dummyodl 124/23 floor 123<br> Banswara Street, 02-577 India.</li>
            <li class="flex gap-3"><img src="@/assets/footer/call.svg" alt=""/>00 1800 245 453</li>
            <li class="flex gap-3"><img src="@/assets/footer/mail.svg" alt=""/>hello@inkyy.com</li>
          </ul>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
  import { useRouter } from 'vue-router';

  const router = useRouter();
  const goToLogin =() => {
    router.push({path: '/login'})
  }
</script>