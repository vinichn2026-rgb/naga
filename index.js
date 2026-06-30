/* ==========================================================================
   NAGALATH DREAM VACATIONS - CORE APP LOGIC & TRANSLATION ENGINE
   ========================================================================== */

// --- DETAILED ITINERARIES DATA IN MULTIPLE LANGUAGES ---
const circuitsItineraries = {
  en: {
    panchabhootha: {
      title: "The Five Elements of Shiva (Pancha Bhootha Stalam)",
      duration: "7 Days / 6 Nights",
      states: "Tamil Nadu & Andhra Pradesh",
      days: [
        { day: "Day 1", title: "Arrival in Chennai & Kalahasti (Air Element)", desc: "Arrive at Chennai. Drive straight to Kalahasti (Andhra Pradesh). Visit Sri Kalahasteeswara Temple representing the Air element. Night stay in Kalahasti." },
        { day: "Day 2", title: "Kanchi Ekambareswarar (Earth Element)", desc: "Drive to Kanchipuram. Visit the historic Ekambareswarar Temple representing the Earth element. Discover the legendary 3,500-year-old mango tree. Evening visit to Varadharaja Perumal temple. Night stay in Kanchipuram." },
        { day: "Day 3", title: "Tiruvannamalai Arunachaleswarar (Fire Element)", desc: "Drive to Tiruvannamalai, the holy hill of Arunachala. Visit Arunachaleswarar Temple representing the Fire element. Experience the peaceful sunset Girivalam path. Night stay in Tiruvannamalai." },
        { day: "Day 4", title: "Transit to Chidambaram & Thillai Natarajar (Sky Element)", desc: "Travel to Chidambaram. Visit the famous Thillai Natarajar Temple representing the Sky/Space element. Participate in the evening Aarati showing the Chidambaram Rahasya. Night stay in Chidambaram." },
        { day: "Day 5", title: "Trichy Jambukeswarar (Water Element)", desc: "Drive to Tiruchirappalli (Trichy). Visit Thiruvanaikaval Jambukeswarar Temple representing the Water element, where the lingam is partially submerged in water. Evening visit to Rockfort Temple. Night stay in Trichy." },
        { day: "Day 6", title: "Srirangam Temple & Return Transit", desc: "Visit Srirangam Ranganathaswamy Temple, the largest active Hindu temple complex in the world. Spend the afternoon exploring the grand corridors. Evening drive to Chennai or Bengaluru for departure." },
        { day: "Day 7", title: "Departure", desc: "Morning shopping or quick local temple visits (Mylapore Kapaleeshwarar) in Chennai. Departure flight/train home." }
      ]
    },
    navagraha: {
      title: "Kumbakonam Navagraha Circuit (9 Planetary Temples)",
      duration: "4 Days / 3 Nights",
      states: "Tamil Nadu",
      days: [
        { day: "Day 1", title: "Arrival in Trichy & Kumbakonam Shrines", desc: "Arrive in Trichy/Coimbatore. Drive to Kumbakonam. Visit Thingaloor (Chandran - Moon) and Alangudi (Guru - Jupiter) temples. Evening relaxation. Night stay in Kumbakonam." },
        { day: "Day 2", title: "Core Navagraha Circuit (Sun, Mars, Mercury)", desc: "Visit Suryanar Kovil (Suriyan - Sun), Kanjanoor (Sukran - Venus), Vaitheeswaran Kovil (Sevvai - Mars), and Thiruvenkadu (Budhan - Mercury). Perform specific parihara poojas. Night stay in Kumbakonam." },
        { day: "Day 3", title: "Outer Shrines (Rahu, Ketu & Shani)", desc: "Drive to Thirunallar (Saneeswaran - Saturn), Keezhaperumpallam (Kethu), and Thirunageswaram (Rahu). Complete special oil bathing rituals at Thirunallar. Evening visit to Sarangapani temple. Night stay in Kumbakonam." },
        { day: "Day 4", title: "Koppeshwarar Temple & Departure", desc: "Morning visit to the magnificent Airavatesvara temple in Darasuram (UNESCO Heritage site). Drive back to Trichy or Chennai for departure." }
      ]
    },
    murugan: {
      title: "Aaru Padai Veedu (6 Holy Abodes of Lord Murugan)",
      duration: "6 Days / 5 Nights",
      states: "Tamil Nadu",
      days: [
        { day: "Day 1", title: "Madurai & Thirupparankundram", desc: "Arrive in Madurai. Visit the 1st abode: Thirupparankundram Temple carved into the hills. Evening visit to the iconic Madurai Meenakshi Amman Temple. Night stay in Madurai." },
        { day: "Day 2", title: "Tiruchendur Murugan Seashore Temple", desc: "Drive to Tiruchendur (2nd abode), situated beautifully on the shore of the Gulf of Mannar. Participate in the ocean bathing ritual and special darshan. Night stay in Tiruchendur." },
        { day: "Day 3", title: "Palani Murugan Temple", desc: "Drive to Palani Hills (3rd abode). Ascend the hill shrine via winch trolley or ropeway. Perform special abhishekam. Spend sunset looking over the valley. Night stay in Palani." },
        { day: "Day 4", title: "Swamimalai Temple (Kumbakonam)", desc: "Drive to Kumbakonam. Visit the 4th abode: Swamimalai Murugan Temple, built on an artificial hillock with 60 steps representing the Tamil years. Night stay in Kumbakonam." },
        { day: "Day 5", title: "Thiruttani & Pazhamudircholai Shrines", desc: "Visit Pazhamudircholai (5th abode) near Madurai. Drive towards Chennai/Thiruttani. Visit Thiruttani Murugan Temple (6th abode) representing peace and quiet meditation. Night stay in Thiruttani or Chennai." },
        { day: "Day 6", title: "Departure", desc: "Morning prayers at local temples and transfer to airport or train station for departure." }
      ]
    },
    kerala: {
      title: "Kerala Shrines & Backwaters Devotional Tour",
      duration: "5 Days / 4 Nights",
      states: "Kerala",
      days: [
        { day: "Day 1", title: "Arrival in Kochi & Chottanikkara Bhagavathy", desc: "Arrive at Kochi Airport. Drive to hotel. Evening visit to Chottanikkara Bhagavathy Temple during the powerful 'Makam Thozhal' or evening Guruthi pooja. Night stay in Kochi." },
        { day: "Day 2", title: "Guruvayur Sri Krishna Temple", desc: "Drive to Guruvayur. Attend the evening darshan at the holy shrine of Guruvayurappa. Experience the classical lighting and temple elephant sanctuaries nearby. Night stay in Guruvayur." },
        { day: "Day 3", title: "Vaikom, Kaduthuruthy, & Ettumanoor Shiva Shrines", desc: "Complete the legendary 'Oonpathinte Koodi' (Three Shiva temples in a single morning). Drive south to the beautiful backwater town of Alleppey. Evening houseboat relaxation. Night stay in Alleppey." },
        { day: "Day 4", title: "Sree Padmanabhaswamy Temple (Trivandrum)", desc: "Drive to Trivandrum (Thiruvananthapuram). Visit the colossal Sree Padmanabhaswamy Temple, the world's richest shrine, to view Lord Vishnu in Anantha Sayanam posture. Wear traditional Mundu dress. Night stay in Trivandrum." },
        { day: "Day 5", title: "Kanyakumari Sunset & Departure", desc: "Morning drive to Kanyakumari. Visit Bhagavathy Amman temple, Vivekananda Rock Memorial, and the confluence of three oceans. Afternoon departure via Trivandrum airport." }
      ]
    },
    karnataka: {
      title: "Coastal Karnataka & Ghat Shrines Circuit",
      duration: "6 Days / 5 Nights",
      states: "Karnataka",
      days: [
        { day: "Day 1", title: "Arrival in Mangalore & Kateel Temple", desc: "Arrive in Mangalore. Visit Kateel Durgaparameshwari Temple set in the middle of the Nandini River. Evening visit to Mangaladevi Temple. Night stay in Mangalore." },
        { day: "Day 2", title: "Dharmasthala & Kukke Subramanya", desc: "Drive to Dharmasthala, the land of charity and justice. Visit Manjunatha Swamy Temple. Continue to Kukke Subramanya Temple nestled in the Western Ghats for Ashlesha Bali or Sarpa Samskara prayers. Night stay in Subramanya." },
        { day: "Day 3", title: "Udupi Sri Krishna Mutt", desc: "Drive to the coastal town of Udupi. Visit the famous Sri Krishna Mutt through the silver Kanakana Kindi window. Tour the holy Pajaka Kshetra. Night stay in Udupi." },
        { day: "Day 4", title: "Kollur Mookambika Temple", desc: "Drive north along the scenic coast to Kollur. Climb the Kodachadri foothill to visit the powerful Mookambika Temple. Attend the evening Mangala Arati. Night stay in Kollur." },
        { day: "Day 5", title: "Murudeshwar & Gokarna Mahabaleshwar", desc: "Visit Murudeshwar temple, featuring the world's second-tallest Shiva statue on the Arabian Sea shore. Continue to Gokarna Mahabaleshwar temple (Atmalinga). Night stay in Gokarna." },
        { day: "Day 6", title: "Departure via Mangalore or Goa", desc: "Morning beach walk or prayers, then drive to Mangalore or Goa Airport for departure." }
      ]
    },
    andhra: {
      title: "Tirupati Balaji & Srisailam Jyotirlinga Special",
      duration: "5 Days / 4 Nights",
      states: "Andhra Pradesh",
      days: [
        { day: "Day 1", title: "Arrival in Chennai & Tirupati Base", desc: "Arrive in Chennai. Drive to Tirupati base (3 hours). Visit Padmavathi Ammavari Temple in Tiruchanur. Relax and prepare for Tirumala ascent. Night stay in Tirupati." },
        { day: "Day 2", title: "Tirumala Lord Venkateswara Darshan (VIP Entry)", desc: "Ascend the Tirumala hills. Participate in the Special Entry Quick Darshan of Lord Balaji. Collect laddu prasadam. Evening drive to Kalahasti to visit Rahu-Ketu temple. Night stay in Tirupati." },
        { day: "Day 3", title: "Drive to Srisailam Hills", desc: "Drive from Tirupati through the dense, beautiful Nallamala forest reserves to Srisailam hill station (approx 7-8 hours). Check into hotel. Evening temple walk. Night stay in Srisailam." },
        { day: "Day 4", title: "Srisailam Mallikarjuna Swamy (Jyotirlinga & Shakti Peeth)", desc: "Visit Mallikarjuna Swamy Temple (one of the 12 Jyotirlingas) and Bhramaramba Devi Temple (one of the 18 Shakti Peeths). Take ropeway to Patala Ganga. Night stay in Srisailam." },
        { day: "Day 5", title: "Departure via Hyderabad", desc: "Morning drive down the hills to Hyderabad (approx 4 hours). Quick tour of Birla Mandir, then drop-off at Hyderabad RGIA Airport for departure." }
      ]
    },
    shirdi: {
      title: "Shirdi Spiritual Tour (from Ramanathapuram)",
      duration: "3 Days / 2 Nights",
      states: "Maharashtra",
      days: [
        { day: "Day 1", title: "Departure & Arrival in Shirdi", desc: "Depart from Ramanathapuram. Travel to Shirdi and check-in to comfortable hotel accommodations. Evening visit to the holy Dwarkamai and Lendi Baug. Night stay in Shirdi." },
        { day: "Day 2", title: "Sri Sai Baba Samadhi Temple & Core Rituals", desc: "Early morning VIP Priority Darshan at the Sri Sai Baba Samadhi Temple. Visit Chavadi, Dixit Wada Museum, and pay respects at the sacred Dhuni (eternal flame). Night stay in Shirdi." },
        { day: "Day 3", title: "Final Prayers & Return Journey", desc: "Attend morning prayers. Check-out and transit back towards departure points. Return to Ramanathapuram with a lifetime of divine blessings." }
      ]
    },
    amarnath: {
      title: "Amarnath Yatra & Kashmir Devotional (from Chennai)",
      duration: "7 Days / 6 Nights",
      states: "Jammu & Kashmir",
      pdf: "assets/Amarnath Package 6 Night 7 Days.pdf",
      days: [
        { day: "Day 1", title: "Arrival in Jammu & Transfer to Katra", desc: "Depart from Chennai airport @ 06:30 AM (report @ 04:30 AM). Transit via Delhi to Jammu airport, arriving @ 01:05 PM. Drive to Katra, check-in, dinner, and overnight stay." },
        { day: "Day 2", title: "Mata Vaishno Devi Darshan", desc: "Early morning trek or optional helicopter ride to the holy shrine of Mata Vaishno Devi. Complete Darshan, return to Katra, and overnight stay at Katra." },
        { day: "Day 3", title: "Srinagar Arrival & Local Sightseeing", desc: "Fly or drive to Srinagar. Check-in to hotel. Visit beautiful Mughal Gardens, Nishat, Shalimar, Chashmashahi, and Shankaracharya Temple. Enjoy a 1-hour Dal Lake Shikara ride." },
        { day: "Day 4", title: "Holy Amarnath Cave Darshan (Baltal Route)", desc: "Proceed to Baltal and board helicopter to the sacred Amarnath Cave. Perform Darshan of the ice Lingam with priority pass (approx. 1 hour). Return to Baltal and transit back to Srinagar." },
        { day: "Day 5", title: "Gulmarg Day Trip", desc: "Full day excursion to Gulmarg (Valley of Flowers). Enjoy nature walks, golf, pony rides, and the famous Gondola cable car ride (optional, own cost) to Apharwat peak." },
        { day: "Day 6", title: "Pahalgam Excursion & Houseboat Stay", desc: "Drive to Pahalgam (Valley of Shepherds), enroute visiting Pampore saffron fields and the 1,000-year-old Awantipura temple ruins. Check-in at Dal Lake Houseboat for dinner and overnight stay." },
        { day: "Day 7", title: "Departure from Srinagar", desc: "Breakfast, hotel checkout, and transfer to Srinagar airport. Return flight to Chennai via Bangalore." }
      ]
    },
    kasi_ayodhya: {
      title: "Ayodhya, Varanasi & BodhGaya Yatra (from Chennai)",
      duration: "5 Days / 4 Nights",
      states: "Uttar Pradesh & Bihar",
      pdf: "assets/Kasi & ayodhya 4N 5D MAA TO PAT 2026.pdf",
      days: [
        { day: "Day 1", title: "Patna Arrival & Bodhgaya Transit", desc: "Fly from Chennai to Patna. Pick up from Patna airport and drive to Bodhgaya (approx. 5 hours). Check-in, visit Bodhgaya temples (Mahabodhi temple), and overnight stay in Bodhgaya." },
        { day: "Day 2", title: "Gaya Rites & Varanasi Transit", desc: "Early morning (04:00 AM) visit to Vishnu Temple in Gaya for Pind Danam ancestral rites. After breakfast, check-out and drive to Varanasi (8 hours). Witness the magnificent evening Ganga Aarti at the ghats." },
        { day: "Day 3", title: "Sacred Temples of Kashi & Sarnath", desc: "Early morning visit to Kashi Vishwanath, Annapurna, and Vishalakshi temples. Afternoon visit to Durga Temple, Tulsi Manas, Sankat Mochan Hanuman Temple, and Sarnath (where Buddha preached his first sermon)." },
        { day: "Day 4", title: "Triveni Sangam Bath & Ayodhya Yatra", desc: "Early morning Ganga bathing. Visit Kaal Bhairav temple. Drive to Allahabad (Prayagraj) for holy bath at Triveni Sangam (confluence of Ganga, Yamuna, Saraswati) and Mangalya Pooja. Evening drive to Ayodhya." },
        { day: "Day 5", title: "Ayodhya Sightseeing & Departure", desc: "Morning bath in Sarayu River. Visit Ram Janmabhoomi Temple, Hanuman Garhi, Sita Rasoi, and Dashrath Mahal. Drive to Lucknow airport for return flight to Chennai." }
      ]
    },
    shirdi_flight: {
      title: "Shirdi Quick Flight Yatra (from Chennai)",
      duration: "2 Days / 1 Night",
      states: "Maharashtra",
      pdf: "assets/Shirdi 1N 2D.pdf",
      days: [
        { day: "Day 1", title: "Flight to Shirdi & Sai Baba Darshan", desc: "Board morning flight from Chennai to Shirdi. On arrival, transfer to hotel. Proceed for Sai Baba VIP Darshan, and visit Dwarkamai, Chavadi, Lendi Baug, and Dixit Wada Museum. Overnight stay in Shirdi." },
        { day: "Day 2", title: "Morning Darshan, Shopping & Return", desc: "Attend early morning Sai Baba Darshan. Enjoy breakfast, check-out, and spend time shopping. Transfer to Shirdi airport for return flight back to Chennai." }
      ]
    }
  },
  ta: {
    panchabhootha: {
      title: "சிவன் பஞ்சபூத ஸ்தலங்கள் (ஐந்து மூலங்கள்)",
      duration: "7 நாட்கள் / 6 இரவுகள்",
      states: "தமிழ்நாடு & ஆந்திரா",
      days: [
        { day: "நாள் 1", title: "சென்னை வருகை & காளஹஸ்தி (காற்று ஸ்தலம்)", desc: "சென்னை வருகை. காளஹஸ்திக்கு பயணம். காற்று ஸ்தலமான காளஹஸ்தீஸ்வரர் கோயிலைத் தரிசனம் செய்தல். காளஹஸ்தியில் தங்குதல்." },
        { day: "நாள் 2", title: "காஞ்சிபுரம் ஏகாம்பரேஸ்வரர் (நில ஸ்தலம்)", desc: "காஞ்சிபுரம் பயணம். நில ஸ்தலமான ஏகாம்பரேஸ்வரர் கோயிலை தரிசித்தல். 3,500 ஆண்டுகள் பழமையான மாமரத்தை அறிதல். காஞ்சிபுரத்தில் தங்குதல்." },
        { day: "நாள் 3", title: "திருவண்ணாமலை அருணாசலேஸ்வரர் (நெருப்பு ஸ்தலம்)", desc: "திருவண்ணாமலை பயணம். நெருப்பு ஸ்தலமான அருணாசலேஸ்வரர் கோயிலை தரிசித்தல். கிரிவலம் சென்று தியானம் செய்தல். திருவண்ணாமலையில் தங்குதல்." },
        { day: "நாள் 4", title: "சிதம்பரம் தில்லை நடராஜர் (ஆகாய ஸ்தலம்)", desc: "சிதம்பரம் பயணம். ஆகாய ஸ்தலமான தில்லை நடராஜர் கோயிலைத் தரிசித்து சிதம்பரம் ரகசியத்தை அறிதல். சிதம்பரத்தில் தங்குதல்." },
        { day: "நாள் 5", title: "திருச்சி ஜம்புகேஸ்வரர் (நீர் ஸ்தலம்)", desc: "திருச்சி திருவானைக்காவல் ஜம்புகேஸ்வரர் (நீர் ஸ்தலம்) கோயிலை தரிசித்தல். இரவில் திருச்சி மலைக்கோட்டை கோயிலை தரிசித்தல். திருச்சியில் தங்குதல்." },
        { day: "நாள் 6", title: "ஸ்ரீரங்கம் ரங்கநாதர் ஆலயம் & திரும்பும் பயணம்", desc: "உலகப் புகழ்பெற்ற ஸ்ரீரங்கம் ரங்கநாதசுவாமி கோயிலைத் தரிசித்து, சென்னை அல்லது பெங்களூருக்கு திரும்புதல்." },
        { day: "நாள் 7", title: "சொந்த ஊர் திரும்புதல்", desc: "சென்னையில் மடிவாலா அல்லது மயிலாப்பூர் கபாலீஸ்வரர் தரிசனம் முடித்து சொந்த ஊர் புறப்படுதல்." }
      ]
    },
    navagraha: {
      title: "கும்பகோணம் நவக்கிரக யாத்திரை (9 கோள்கள்)",
      duration: "4 நாட்கள் / 3 இரவுகள்",
      states: "தமிழ்நாடு",
      days: [
        { day: "நாள் 1", title: "திருச்சி வருகை & கும்பகோணம் ஆலயங்கள்", desc: "திருச்சி வந்து கும்பகோணம் அடைதல். திங்களூர் (சந்திரன்), ஆலங்குடி (குரு) கோயில்களைத் தரிசித்து கும்பகோணத்தில் தங்குதல்." },
        { day: "நாள் 2", title: "நவக்கிரக மையக் கோயில்கள்", desc: "சூரியனார் கோவில் (சூரியன்), கஞ்சனூர் (சுக்கிரன்), வைத்தீஸ்வரன் கோவில் (செவ்வாய்), திருவெண்காடு (புதன்) தரிசனம். கும்பகோணத்தில் தங்குதல்." },
        { day: "நாள் 3", title: "வெளிவட்ட நவக்கிரக கோயில்கள்", desc: "திருநள்ளாறு (சனி), கீழப்பெரும்பள்ளம் (கேது), திருநாகேஸ்வரம் (ராகு) தரிசனம். திருநள்ளாறில் எள் விளக்கு ஏற்றி சனிக்கோயில் வழிபாடு செய்தல்." },
        { day: "நாள் 4", title: "தாராசுரம் ஐராவதீஸ்வரர் & புறப்பாடு", desc: "யுனெஸ்கோ தாராசுரம் ஐராவதீஸ்வரர் கோயில் தரிசனம். திருச்சி அல்லது சென்னை ரயில் நிலையம்/விமான நிலையத்திற்கு புறப்பாடு." }
      ]
    },
    murugan: {
      title: "அறுபடை வீடு யாத்திரை (முருகனின் 6 வீடுகள்)",
      duration: "6 நாட்கள் / 5 இரவுகள்",
      states: "தமிழ்நாடு",
      days: [
        { day: "நாள் 1", title: "மதுரை & திருப்பரங்குன்றம் தரிசனம்", desc: "மதுரை வந்து அடைதல். முருகனின் முதல் வீடான திருப்பரங்குன்றம் மற்றும் மதுரை மீனாட்சி அம்மன் தரிசனம். மதுரையில் தங்குதல்." },
        { day: "நாள் 2", title: "திருச்செந்தூர் சுப்பிரமணிய சுவாமி திருக்கோயில்", desc: "இரண்டாம் வீடான திருச்செந்தூர் கடற்கரை கோயிலுக்கு பயணம். கடல் நீராடி சண்முகர் தரிசனம். திருச்செந்தூரில் தங்குதல்." },
        { day: "நாள் 3", title: "பழநி தண்டாயுதபாணி திருக்கோயில்", desc: "மூன்றாம் வீடான பழநி மலைக்கு பயணம். ரோப் கார் அல்லது வின்ச் மூலம் மலை ஏறி முருகன் தரிசனம். பழநியில் தங்குதல்." },
        { day: "நாள் 4", title: "சுவாமிமலை சுவாமிநாத சுவாமி திருக்கோயில்", desc: "நான்காம் வீடான சுவாமிமலைக்கு பயணம். தமிழ் வருடங்களைக் குறிக்கும் 60 படிகள் ஏறி சுவாமிநாதனை தரிசித்தல். கும்பகோணத்தில் தங்குதல்." },
        { day: "நாள் 5", title: "திருத்தணி & பழமுதிர்சோலை", desc: "ஐந்தாம் வீடான பழமுதிர்சோலை தரிசனம். பின்னர் ஆறாம் வீடான திருத்தணி தணிகைமலை முருகன் தரிசனம். சென்னை/திருத்தணியில் தங்குதல்." },
        { day: "நாள் 6", title: "புறப்பாடு", desc: "காலை சென்னை அல்லது உள்ளூர் கோயில்களில் வழிபாடு செய்துவிட்டு விடைபெறுதல்." }
      ]
    },
    kerala: {
      title: "கேரளா ஆன்மீகத் திருத்தலங்கள் யாத்திரை",
      duration: "5 நாட்கள் / 4 இரவுகள்",
      states: "கேரளா",
      days: [
        { day: "நாள் 1", title: "கொச்சி வருகை & சோட்டாணிக்கரை பகவதி", desc: "கொச்சி விமான நிலையம் வந்து, சோட்டாணிக்கரை பகவதி அம்மன் கோயிலின் மகம் தொழல் தரிசனம். கொச்சியில் தங்குதல்." },
        { day: "நாள் 2", title: "குருவாயூர் ஸ்ரீ கிருஷ்ணர் ஆலயம்", desc: "குருவாயூர் பயணம். மாலை குருவாயூரப்பன் நெய் விளக்கு தரிசனம். குருவாயூரில் தங்குதல்." },
        { day: "நாள் 3", title: "வைக்கம், கடுத்துருத்தி, ஏட்டுமானூர் சிவாலயங்கள்", desc: "ஒரே நாளில் மூன்று பிரசித்தி பெற்ற கேரளா சிவாலய தரிசனம். மாலை ஆலப்புழா படகு இல்லத்தில் ஓய்வு." },
        { day: "நாள் 4", title: "திருவனந்தபுரம் பத்மநாப சுவாமி திருக்கோயில்", desc: "திருவனந்தபுரம் பயணம். உலகின் மிகப்பணக்கார பத்மநாப சுவாமி கோயிலில் அனந்தசயன விஷ்ணு தரிசனம். முண்டு அணிந்து செல்ல வேண்டும்." },
        { day: "நாள் 5", title: "கன்னியாகுமரி தரிசனம் & புறப்பாடு", desc: "கன்னியாகுமரி பகவதி அம்மன் தரிசனம், விவேகானந்தர் பாறை பார்த்துவிட்டு திருவனந்தபுரம் வழியாக புறப்பாடு." }
      ]
    },
    karnataka: {
      title: "கடலோர கர்நாடகா & மலைநாட்டின் புண்ணிய தலங்கள்",
      duration: "6 நாட்கள் / 5 இரவுகள்",
      states: "கர்நாடகா",
      days: [
        { day: "நாள் 1", title: "மங்களூர் வருகை & கத்தீல் ஆலயம்", desc: "மங்களூர் வந்து ஆற்றுக்கு நடுவே அமைந்துள்ள கத்தீல் துர்காபரமேஸ்வரி அம்மன் தரிசனம். மங்களூரில் தங்குதல்." },
        { day: "நாள் 2", title: "தர்மஸ்தலா & குக்கே சுப்பிரமண்யா", desc: "தர்மஸ்தலா மஞ்சுநாதர் தரிசனம் மற்றும் குக்கே சுப்பிரமண்யா கோயிலில் சர்ப்ப சமஸ்கார பூஜையில் பங்கேற்றல். சுப்பிரமண்யாவில் தங்குதல்." },
        { day: "நாள் 3", title: "உடுப்பி ஸ்ரீ கிருஷ்ணர் மடம்", desc: "உடுப்பி பயணம். கனகன கிண்டி வழியாக உடுப்பி பாலகிருஷ்ணனை தரிசித்தல். உடுப்பியில் தங்குதல்." },
        { day: "நாள் 4", title: "கொல்லூர் மூகாம்பிகை ஆலயம்", desc: "கொல்லூர் பயணம். மூகாம்பிகை அம்மனை தரிசித்து மாலை மங்கள ஆர்த்தியில் பங்கேற்றல். கொல்லூரில் தங்குதல்." },
        { day: "நாள் 5", title: "முருகேஸ்வரா & கோகர்ணா மஹாபலேஷ்வர்", desc: "முருகேஸ்வரா பிரம்மாண்ட சிவன் சிலை தரிசனம் மற்றும் கோகர்ணா ஆத்மலிங்க ஈஸ்வரன் தரிசனம்." },
        { day: "நாள் 6", title: "மங்களூர்/கோவா வழியாக புறப்பாடு", desc: "காலை பிராத்தனைகள் முடித்துவிட்டு மங்களூர் அல்லது கோவா விமான நிலையத்திலிருந்து திரும்புதல்." }
      ]
    },
    andhra: {
      title: "திருப்பதி பாலாஜி & ஸ்ரீசைலம் ஜோதிர்லிங்க யாத்திரை",
      duration: "5 நாட்கள் / 4 இரவுகள்",
      states: "ஆந்திர பிரதேசம்",
      days: [
        { day: "நாள் 1", title: "சென்னை வருகை & திருப்பதி பயணம்", desc: "சென்னை வந்து திருச்சானூர் பத்மாவதி தாயார் தரிசனம் முடித்து திருப்பதி திருமலை அடைதல்." },
        { day: "நாள் 2", title: "திருமலை பாலாஜி தரிசனம் (வி.ஐ.பி விரைவு தரிசனம்)", desc: "ஏழுமலையான் வி.ஐ.பி விரைவு தரிசனம். லட்டு பிரசாதம் பெற்று காளஹஸ்தி இராகு-கேது கோயில் தரிசனம். திருப்பதியில் தங்குதல்." },
        { day: "நாள் 3", title: "நல்லமலா காடுகள் வழியாக ஸ்ரீசைலம் பயணம்", desc: "திருப்பதியிலிருந்து ஸ்ரீசைலம் மலைப்பாதையில் அடர்ந்த காடுகள் வழியாக 8 மணிநேர பயணம். ஸ்ரீசைலம் அடைதல்." },
        { day: "நாள் 4", title: "ஸ்ரீசைலம் மல்லிகார்ஜுன சுவாமி ஜோதிர்லிங்கம்", desc: "மல்லிகார்ஜுனர் ஜோதிர்லிங்கம் மற்றும் பிரமராம்பாள் சக்தி பீடம் தரிசனம். பாதாள கங்கையில் நீராடுதல்." },
        { day: "நாள் 5", title: "ஹைதராபாத் வழியாக புறப்பாடு", desc: "ஹைதരാബാத் வந்து பிர்லா மந்திர் தரிசனம் முடித்து, ஹைதராபாத் விமான நிலையத்திலிருந்து திரும்புதல்." }
      ]
    },
    shirdi: {
      title: "ஷீரடி ஆன்மீக யாத்திரை (இராமநாதபுரத்திலிருந்து)",
      duration: "3 நாட்கள் / 2 இரவுகள்",
      states: "மகாராஷ்டிரா",
      days: [
        { day: "நாள் 1", title: "புறப்பாடு & ஷீரடி வந்தடைதல்", desc: "இராமநாதபுரத்திலிருந்து புறப்பட்டு, ஷீரடி வந்தடைந்து ஹோட்டலில் தங்குதல். மாலையில் துவாரகாமாய் மற்றும் லெண்டி பாக் தரிசனம்." },
        { day: "நாள் 2", title: "ஸ்ரீ சாய் பாபா சமாதி மந்திர் & முக்கிய வழிபாடுகள்", desc: "அதிகாலை ஸ்ரீ சாய் பாபா சமாதி மந்திரில் வி.ஐ.பி விரைவு தரிசனம். சாவடி, தீட்சித் வாடா அருங்காட்சியகம் மற்றும் புனித துனி (அக்னி குண்டம்) தரிசனம்." },
        { day: "நாள் 3", title: "இறுதி வழிபாடுகள் & திரும்பும் பயணம்", desc: "காலை வழிபாடுகளை முடித்துக் கொண்டு இராமநாதபுரம் நோக்கி திரும்புதல். சாய் பாபாவின் அருள் ஆசிகளுடன் பயணம் நிறைவடைதல்." }
      ]
    },
    amarnath: {
      title: "அமர்நாத் யாத்திரை & காஷ்மீர் ஆன்மீகத் திருத்தலங்கள் (சென்னையிலிருந்து)",
      duration: "7 நாட்கள் / 6 இரவுகள்",
      states: "ஜம்மு & காஷ்மீர்",
      pdf: "assets/Amarnath Package 6 Night 7 Days.pdf",
      days: [
        { day: "நாள் 1", title: "ஜம்மு வருகை & கத்ரா பயணம்", desc: "காலை 04:30 மணிக்கு சென்னை விமான நிலையம் வந்து, 06:30 விமானத்தில் டெல்லி வழியாக மதியம் 01:05 மணிக்கு ஜம்மு வந்தடைதல். கத்ரா ஹோட்டலில் தங்குதல்." },
        { day: "நாள் 2", title: "மாதா வைஷ்ணோ தேவி தரிசனம்", desc: "அதிகாலை எழுந்து மாதா வைஷ்ணோ தேவி கோயிலுக்கு ஹெலிகாப்டர் (சொந்த செலவில்) அல்லது நடைபயணமாக சென்று தரிசனம் செய்தல்." },
        { day: "நாள் 3", title: "ஸ்ரீநகர் வருகை & உள்ளூர் தரிசனம்", desc: "ஸ்ரீநகர் வந்தடைந்து முகலாய தோட்டங்கள், நிஷாத் பூங்கா, ஷாலிமார் மற்றும் சங்கராச்சாரியார் கோயில் தரிசனம். தால் ஏரியில் 1 மணிநேரம் சிகாரா படகு சவாரி செய்தல்." },
        { day: "நாள் 4", title: "அமர்நாத் குகை தரிசனம் (ஹெலிகாப்டர் மூலம்)", desc: "பால்தாலில் இருந்து ஹெலிகாப்டர் மூலம் அமர்நாத் பனிலிங்க குகைக்கு சென்று சிறப்பு வி.ஐ.பி தரிசனம் செய்தல். மீண்டும் ஸ்ரீநகர் திரும்புதல்." },
        { day: "நாள் 5", title: "குல்மார்க் ஒரு நாள் சுற்றுலா", desc: "குல்மார்க் சென்று இயற்கை எழில் கொஞ்சும் பகுதிகளை கண்டு மகிழ்தல். கோண்டோலா கேபிள் கார் சவாரி (சொந்த செலவில்) செய்தல்." },
        { day: "நாள் 6", title: "பஹல்காம் சுற்றுலா & ஹவுஸ்போட் தங்குதல்", desc: "பஹல்காம் பயணம். குங்குமப்பூ வயல்கள் மற்றும் 1000 ஆண்டுகள் பழமையான அவந்திபுரா கோயில் இடிபாடுகளைப் பார்த்தல். தால் ஏரி ஹவுஸ்போட்டில் தங்குதல்." },
        { day: "நாள் 7", title: "ஸ்ரீநகரிலிருந்து புறப்பாடு", desc: "காலை உணவு முடித்து, ஸ்ரீநகர் விமான நிலையத்திலிருந்து பெங்களூரு வழியாக சென்னை திரும்புதல்." }
      ]
    },
    kasi_ayodhya: {
      title: "அயோத்தி, வாரணாசி & கயா ஆன்மீக யாத்திரை (சென்னையிலிருந்து)",
      duration: "5 நாட்கள் / 4 இரவுகள்",
      states: "உத்தரபிரதேசம் & பீகார்",
      pdf: "assets/Kasi & ayodhya 4N 5D MAA TO PAT 2026.pdf",
      days: [
        { day: "நாள் 1", title: "பாட்నా வருகை & புத்த கயா பயணம்", desc: "சென்னையிலிருந்து பாட்னா விமான நிலையம் வந்தடைந்து கயா பயணம். புத்த கயாவில் தங்குதல் மற்றும் மஹாபோதி கோயில் தரிசனம்." },
        { day: "நாள் 2", title: "கயா பிண்ட தானம் & வாரணாசி பயணம்", desc: "அதிகாலை 4 மணிக்கு விష్ணு பாத கோயிலில் முன்னோர்களுக்கு பிண்ட தான சடங்குகளை செய்தல். வாரணாசி அடைந்து மாலை கங்கா ஆரத்தி தரிசனம்." },
        { day: "நாள் 3", title: "காசி விஸ்வநாதர் & சாரநாத் தரிசனம்", desc: "காசி விஸ்வநாதர், அன்னபூரணி, விசாலாட்சி தரிசனம். மாலையில் துர்கை கோயில், அனுமன் கோயில் மற்றும் சாரநாத் புத்த ஸ்தூபி தரிசனம்." },
        { day: "நாள் 4", title: "திரிவேணி சங்கமம் புனித நீராடல் & அயோத்தி", desc: "கங்கை நதியில் புனித நீராடல். அலகாபாத் திரிவேணி சங்கமத்தில் புனித நீராடி மங்கல்ய பூஜை செய்தல். மாலையில் அயோத்தி வந்தடைதல்." },
        { day: "நாள் 5", title: "அயோத்தி ராமர் கோயில் தரிசனம் & புறப்பாடு", desc: "சரயு நதியில் நீராடி, அயோத்தி ராமர் கோயில், அனுமன் கடி, சீதா சமையலறை தரிசனம். லக்னோவிலிருந்து சென்னைக்கு விமானம் மூலம் திரும்புதல்." }
      ]
    },
    shirdi_flight: {
      title: "ஷீரடி விரைவு விமான யாத்திரை (சென்னையிலிருந்து)",
      duration: "2 நாட்கள் / 1 இரவு",
      states: "மகாராஷ்டிரா",
      pdf: "assets/Shirdi 1N 2D.pdf",
      days: [
        { day: "நாள் 1", title: "ஷீரடி வருகை & சாய் பாபா தரிசனம்", desc: "சென்னையிலிருந்து ஷீரடிக்கு விமான பயணம். ஹோட்டலில் தங்கி, சாய் பாபா வி.ஐ.பி தரிசனம், துவாரகாமாய், சாவடி, லெண்டி பாக் தரிசனம்." },
        { day: "நாள் 2", title: "காலை தரிசனம் & சென்னை திரும்புதல்", desc: "அதிகாலை சாய் பாபா தரிசனம் முடித்து, காலை உணவு மற்றும் ஷாப்பிங். ஷீரடி விமான நிலையத்திலிருந்து சென்னை திரும்புதல்." }
      ]
    }
  },
  // Other languages default to English content in dynamic templates or translated summaries for modal rendering.
  // We can replicate the English structured days array for other languages below.
};

// Add shortcuts to allow translation in other languages if they select it
circuitsItineraries.te = circuitsItineraries.en;
circuitsItineraries.kn = circuitsItineraries.en;
circuitsItineraries.ml = circuitsItineraries.en;
circuitsItineraries.hi = circuitsItineraries.en;

// --- DYNAMIC DICTIONARY FOR i18n ---
const translations = {
  en: {
    "doc-title": "Nagalath Dream Vacations | Premium South Indian Temple Tour & Pilgrimage Planner",
    "nav-circuits": "Sacred Circuits",
    "nav-packages": "Yatra Packages",
    "nav-planner": "Yatra Planner",
    "nav-senior-care": "Senior Care",
    "nav-temple-guide": "Temple Guide",
    "nav-faqs": "FAQs",
    "nav-plan-now": "Plan Now",
    "sec-packages-sub": "Estimated Investment",
    "sec-packages-title": "Approximate Yatra Packages",
    "sec-packages-desc": "Explore our pricing models based on travel standard tiers. Note that final costs vary depending on custom routes, specific dates, and pooja bookings.",
    "pkg-std-badge": "Comfort Value",
    "pkg-std-title": "Standard Yatra",
    "pkg-std-price": "3,500",
    "pkg-period": "/ day / pilgrim",
    "pkg-std-desc": "A peaceful, well-planned spiritual tour offering essential comfort and clean accommodations.",
    "pkg-f-hotel-3": "3-Star Clean Hotels (AC)",
    "pkg-f-car-sedan": "AC Sedan (Dzire/Etios)",
    "pkg-f-food-std": "Pure Veg Breakfast & Dinner",
    "pkg-f-ticket-std": "General Temple Entry Assistance",
    "pkg-f-support-24": "24/7 Remote Travel Support",
    "pkg-btn-select": "Select Package",
    "pkg-prem-badge": "Most Popular",
    "pkg-prem-title": "Premium Yatra",
    "pkg-prem-price": "5,500",
    "pkg-prem-desc": "Highly recommended for senior citizens, offering elevated vehicle sizes and premium services.",
    "pkg-f-hotel-4": "4-Star / Elite Heritage Hotels",
    "pkg-f-car-suv": "AC Innova Crysta (Comfy Ride)",
    "pkg-f-food-prem": "Satvik Veg Breakfast, Lunch, Dinner",
    "pkg-f-senior-priority": "Senior Citizen Queue & Entry Support",
    "pkg-f-driver-guide": "Experienced Driver-cum-Guide",
    "pkg-lux-badge": "Ultimate Devotion",
    "pkg-lux-title": "Luxury VIP Yatra",
    "pkg-lux-price": "8,500",
    "pkg-lux-desc": "Exclusive spiritual treatment with 5-star heritage stays, VIP entries, and dedicated helpers.",
    "pkg-f-hotel-5": "5-Star Luxury Resorts / Palaces",
    "pkg-f-car-luxury": "Premium SUV / Luxury Coach",
    "pkg-f-food-diet": "Diet-specific Satvik Gourmet Meals",
    "pkg-f-vip-darshan": "VIP Quick-Entry & Pre-booked Pujas",
    "pkg-f-personal-helper": "Dedicated Personal Helper Escort",
    "hero-badge": "Divine Pilgrimage Services",
    "hero-title": "Embark on a Divine Soul-Stirring Pilgrimage",
    "hero-subtitle": "Experience custom-crafted yatras through the sacred temples of South India. Tailored for families and designed with special care for senior citizens.",
    "hero-btn-journey": "Begin Your Sacred Journey",
    "hero-btn-circuits": "Explore Holy Circuits",
    "hero-feat-routes": "Curated Routes",
    "hero-feat-senior": "Senior Citizen Priority",
    "hero-feat-whatsapp": "WhatsApp Planning",
    "stats-yatras": "Yatras Organized",
    "stats-temples": "Temples Guided",
    "stats-seniors": "Satisfied Senior Citizens",
    "stats-itineraries": "Customized Itineraries",
    "sec-planner-sub": "Custom Itinerary Builder",
    "sec-planner-title": "Plan Your Sacred Yatra",
    "sec-planner-desc": "Create your custom temple tour. Share your travel preferences with our experts, and we will formulate a personalized itinerary for you.",
    "step-label-1": "Purpose",
    "step-label-2": "Routes & Dates",
    "step-label-3": "Comfort & Care",
    "step-label-4": "Pooja Options",
    "step-label-5": "Finalize",
    "step1-title": "What is the focus of your pilgrimage?",
    "step1-desc": "Select the spiritual focus that best aligns with your journey.",
    "purpose-gen-title": "General Pilgrimage",
    "purpose-gen-desc": "Seek blessings, visit historical temple complexes, and enjoy peaceful darshans.",
    "purpose-rem-title": "Remedial & Parihara",
    "purpose-rem-desc": "Perform specific rituals, Homas, and ancestral rites (e.g., Navagraha Pariharams, Rameswaram Tharpanam).",
    "purpose-shiva-title": "Shiva Element Circuit",
    "purpose-shiva-desc": "Visit the five ancient shrines of Lord Shiva representing Earth, Water, Fire, Air, and Sky.",
    "purpose-murugan-title": "Aaru Padai Veedu",
    "purpose-murugan-desc": "A sacred journey to the six abodes of Lord Murugan scattered across beautiful locations in Tamil Nadu.",
    "btn-next": "Next Step",
    "btn-back": "Back",
    "step2-title": "Where do you start, and for how long?",
    "step2-desc": "Define your starting base and desired travel duration.",
    "lbl-start-city": "Starting City",
    "lbl-duration": "Yatra Duration",
    "opt-dur-short": "3 to 5 Days (Short Circuit)",
    "opt-dur-std": "5 to 7 Days (Standard Circuit)",
    "opt-dur-comp": "7 to 10 Days (Comprehensive Tour)",
    "opt-dur-long": "10+ Days (Complete South Yatra)",
    "lbl-date": "Preferred Travel Date",
    "lbl-target-states": "Preferred States to Cover",
    "state-tn": "Tamil Nadu",
    "state-kl": "Kerala",
    "state-ka": "Karnataka",
    "state-ap": "Andhra/Telangana",
    "step3-title": "Companions & Comfort Tiers",
    "step3-desc": "Help us size the travel group and customize accommodation standards.",
    "lbl-pilgrim-count": "Number of Pilgrims",
    "lbl-travel-standard": "Travel Standards",
    "tier-std-title": "Standard",
    "tier-std-desc": "3-star Hotels, AC Sedans",
    "tier-prem-title": "Premium",
    "tier-prem-desc": "4-star stays, Innova Cabs",
    "tier-lux-title": "Luxury / VIP",
    "tier-lux-desc": "5-star stays, VIP Darshans, SUV",
    "senior-check-title": "Are Senior Citizens traveling with you?",
    "senior-check-desc": "Enable to access dedicated senior priority care, slow pace planning, and ground floor stays.",
    "senior-sub-options-title": "Select Required Senior Care Accommodations:",
    "senior-opt-rooms": "Ground Floor / Lift Access Rooms",
    "senior-opt-wheelchair": "Wheelchair Support at Temple Entry",
    "senior-opt-breaks": "Slow Paced Route (Frequent Rest Breaks)",
    "senior-opt-helper": "Driver/Helper escort to Temple Entrance",
    "step4-title": "Special Pooja & Offerings",
    "step4-desc": "Would you like us to coordinate special rituals or bookings during your pilgrimage?",
    "lbl-pooja-needs": "Pooja Accommodations Needed:",
    "pooja-vip-title": "VIP Quick Darshan",
    "pooja-vip-desc": "Skip lines where online pre-booking is available.",
    "pooja-arch-title": "Archana / Abhishekam",
    "pooja-arch-desc": "Pre-book ritual slots under family members' names.",
    "pooja-homa-title": "Remedy Homa/Yajna",
    "pooja-homa-desc": "Special poojas for astrological remedies (Navagraha).",
    "pooja-ancestral-title": "Ancestral Rites",
    "pooja-ancestral-desc": "Arrange guide and materials for holy bathing and rites.",
    "lbl-custom-requests": "Custom Temple Requests or Notes (Optional)",
    "placeholder-custom-notes": "Tell us if you want to include specific temples not listed, or if you have specific physical or dietary restrictions (e.g. Pure Veg Jain Food)...",
    "btn-review-itinerary": "Review Itinerary",
    "step5-title": "Your Custom Yatra Summary",
    "step5-desc": "Review your choices. Click 'Discuss on WhatsApp' to immediately connect with our travel expert, or submit via the form below.",
    "sum-lbl-purpose": "Yatra Focus",
    "sum-lbl-start": "Starting From",
    "sum-lbl-duration": "Duration",
    "sum-lbl-date": "Travel Date",
    "sum-lbl-states": "Covering States",
    "sum-lbl-pilgrims": "Travelers",
    "sum-lbl-tier": "Travel Standard",
    "sum-lbl-seniors": "Senior Citizens",
    "sum-lbl-poojas": "Requested rituals:",
    "sum-lbl-notes": "Special Notes:",
    "btn-submit-wa": "Discuss & Finalize on WhatsApp",
    "or-submit-email": "OR SUBMIT VIA EMAIL",
    "placeholder-name": "Your Name",
    "placeholder-phone": "Phone Number / Mobile",
    "btn-submit-email": "Submit Inquiry Request",
    "sec-circuits-sub": "Holy Destinations",
    "sec-circuits-title": "Explore Sacred Circuits",
    "sec-circuits-desc": "We have meticulously designed these routes for maximum spiritual experience, geographical logic, and driving comfort.",
    "filter-all": "All Regions",
    "filter-tn": "Tamil Nadu",
    "filter-kl": "Kerala",
    "filter-ka": "Karnataka",
    "filter-ap": "Andhra Pradesh",
    "c1-badge": "Shiva Element",
    "c1-name-img": "Pancha Bhootha Stalam",
    "c1-duration": "7 Days / 6 Nights",
    "c1-title": "The Five Elements of Shiva",
    "c1-summary": "A profound circuit covering the five South Indian temples that represent Shiva in the elemental forms: Earth, Water, Fire, Air, and Space.",
    "c1-hl1": "Chidambaram (Sky/Space)",
    "c1-hl2": "Tiruvannamalai (Fire)",
    "c1-hl3": "Kalahasti (Air) & Kanchi (Earth)",
    "c2-badge": "Astrological",
    "c2-name-img": "Navagraha Temples",
    "c2-duration": "4 Days / 3 Nights",
    "c2-title": "Kumbakonam Navagraha Circuit",
    "c2-summary": "Align your planetary alignments by visiting all nine planetary (Navagraha) temples situated around Kumbakonam in a geographically optimal order.",
    "c2-hl1": "Suryanar Kovil (Sun Temple)",
    "c2-hl2": "Thingaloor (Moon) & Vaitheeswaran (Mars)",
    "c2-hl3": "Shani Temple at Thirunallar",
    "c3-badge": "Murugan Devotional",
    "c3-name-img": "Aaru Padai Veedu",
    "c3-duration": "6 Days / 5 Nights",
    "c3-title": "Six Abodes of Lord Murugan",
    "c3-summary": "A glorious pilgrimage visiting all six holy battle camps of Lord Murugan, offering spiritual elevation and stunning temple architecture landscapes.",
    "c3-hl1": "Thirupparankundram & Alagar Kovil",
    "c3-hl2": "Tiruchendur Seashore Temple",
    "c3-hl3": "Palani Hills, Swamimalai & Pazhamudircholai",
    "c4-badge": "Heritage & Peace",
    "c4-name-img": "Kerala Devotional",
    "c4-duration": "5 Days / 4 Nights",
    "c4-title": "Kerala Shrines & Backwaters",
    "c4-summary": "Experience the pristine temple systems of Kerala, characterized by wood-and-copper architecture, deep discipline, and serene backwater settings.",
    "c4-hl1": "Sree Padmanabhaswamy Temple (Trivandrum)",
    "c4-hl2": "Guruvayur Sri Krishna Temple",
    "c4-hl3": "Chottanikkara Bhagavathy Temple",
    "c5-badge": "Coastal & Western Ghats",
    "c5-name-img": "Karnataka Sacred",
    "c5-duration": "6 Days / 5 Nights",
    "c5-title": "Coastal Karnataka & Ghat Shrines",
    "c5-summary": "Traverse the beautiful Western Ghats and coastal belt of Karnataka to seek blessings at historically rich and naturally scenic pilgrimage centers.",
    "c5-hl1": "Kollur Mookambika Temple",
    "c5-hl2": "Dharmasthala Manjunatha & Kukke Subramanya",
    "c5-hl3": "Murudeshwar (Huge Shiva Statue) & Udupi",
    "c6-badge": "VIP Darshan",
    "c6-name-img": "Andhra Shrines",
    "c6-duration": "5 Days / 4 Nights",
    "c6-title": "Tirupati Balaji & Srisailam",
    "c6-summary": "A divine trip to the richest hill shrine of Lord Venkateswara at Tirupati paired with Srisailam Mallikarjuna Swamy, a holy Jyotirlinga shrine.",
    "c6-hl1": "Tirumala Tirupati (VIP Quick Entry)",
    "c6-hl2": "Kalahasti (Rahu Ketu Parihara Kovil)",
    "c6-hl3": "Srisailam Jyotirlinga (Hills of Nallamala)",
    "c7-badge": "Featured Tour",
    "c7-name-img": "Shirdi Tour",
    "c7-duration": "3 Days / 2 Nights",
    "c7-title": "Shirdi Spiritual Tour",
    "c7-summary": "Seek blessings of Sri Sai Baba. A special customized yatra departing from Ramanathapuram with priority darshan, comfortable stays, and complete care.",
    "c7-hl1": "Departure from Ramanathapuram",
    "c7-hl2": "Priority Darshan & Dhuni Visit",
    "c7-hl3": "Hygienic Stay & Food Included",
    "filter-north": "North India & National",
    "c8-badge": "Himalayan Sacred",
    "c8-name-img": "Amarnath Yatra",
    "c8-duration": "7 Days / 6 Nights",
    "c8-title": "Amarnath Yatra & Kashmir",
    "c8-summary": "A divine Himalayan pilgrimage to the holy Amarnath Cave ice lingam, combined with Vaishno Devi Darshan and Srinagar sightseeing.",
    "c8-hl1": "Vaishno Devi Temple Darshan",
    "c8-hl2": "Amarnath Cave VIP Helicopter Entry",
    "c8-hl3": "Houseboat Stay & Gulmarg Tour",
    "c9-badge": "Heritage Pilgrimage",
    "c9-name-img": "Kasi & Ayodhya",
    "c9-duration": "5 Days / 4 Nights",
    "c9-title": "Ayodhya, Kasi & Bodhgaya Yatra",
    "c9-summary": "Embark on a sacred journey covering Lord Rama's birthplace in Ayodhya, the ancient ghats of Varanasi, and the holy site of Gaya.",
    "c9-hl1": "Kashi Vishwanath & Ganga Aarti",
    "c9-hl2": "Ayodhya Ram Mandir Darshan",
    "c9-hl3": "Gaya Pind Danam Ancestral Rites",
    "c10-badge": "Flight Package",
    "c10-name-img": "Shirdi Flight Tour",
    "c10-duration": "2 Days / 1 Night",
    "c10-title": "Shirdi Quick Flight Yatra",
    "c10-summary": "A convenient and quick flight package from Chennai to seek blessings of Sri Sai Baba at Shirdi with premium accommodation.",
    "c10-hl1": "Two-Way Flight Tickets Included",
    "c10-hl2": "VIP Darshan at Sai Baba Temple",
    "c10-hl3": "Clean Stays & AC Transfers",
    "btn-view-itinerary": "View Itinerary",
    "btn-book-circuit": "Book Circuit",
    "sec-senior-sub": "Dedicated Care Initiative",
    "sec-senior-title": "Elders First: Senior-Friendly Travel",
    "sec-senior-desc": "We understand that a temple pilgrimage can be physically demanding for elders, grandparents, and senior citizens. That is why our yatras are specifically planned with comfort and slow pacing in mind.",
    "bubble-slow": "Slow Paced",
    "bubble-wheelchair": "Wheelchair Assist",
    "bubble-hotel": "Near-Temple Stays",
    "bubble-food": "Special Food",
    "care-f1-title": "Queue Bypass & Wheelchair Assistance",
    "care-f1-desc": "We arrange wheelchair pushers and VIP quick-darshan tickets where available to eliminate long hours of standing in queues.",
    "care-f2-title": "Temple-Adjacent, Ground Floor Hotels",
    "care-f2-desc": "Our contracted hotels are within walking distance to the temple gopurams, and we pre-book ground floor rooms or lift-accessible rooms.",
    "care-f3-title": "Low Floor, Comfortable Cabs",
    "care-f3-desc": "We utilize vehicles with low-step ingress, high head-clearance, and soft suspension (e.g. Toyota Innova Crysta) driven by experienced, polite local drivers.",
    "care-f4-title": "Satvik & Diet-Specific Meals",
    "care-f4-desc": "Enjoy clean, hygienic, and authentic South Indian vegetarian food with options for customized diets (Jain meals, salt-free, or diabetic-friendly menus).",
    "sec-guide-sub": "Pilgrim Knowledge Base",
    "sec-guide-title": "Temple Rituals & Guidelines",
    "sec-guide-desc": "Crucial rules, traditional protocols, and recommended dress codes to ensure a seamless, respectful visit to South Indian holy shrines.",
    "tab-hdr-dress": "Dress Code & Protocol",
    "tab-hdr-timings": "General Temple Timings",
    "tab-hdr-darshan": "Online Ticket Booking",
    "dress-title": "Strict Traditional Dress Codes",
    "dress-desc": "South Indian temples maintain rigorous spiritual hygiene codes. Adhering to the dress rules is mandatory for entering internal sanctums.",
    "dress-l1": "For Men: Dhoti (Veshti/Mundu) or Pyjama with an upper cloth (Angavastram). Pants, jeans, shorts, and lungis are prohibited in core sanctums. Shirts must be removed in many Kerala temples.",
    "dress-l2": "For Women: Sarees, half-sarees, or Salwar Kameez with Dupatta. Jeans, tight trousers, and sleeveless tops are not permitted.",
    "dress-l3": "Electronic Gadgets: Mobile phones, cameras, smartwatches, and leather belts/wallets are strictly banned inside temple premises.",
    "proto-card-title": "Do's & Don't Summary",
    "proto-do-1": "Wear traditional light-colored cotton garments.",
    "proto-do-2": "Wash hands and feet before entering.",
    "proto-dont-1": "No photography or videography inside.",
    "proto-dont-2": "Do not carry leather bags, belts or phones.",
    "time-title": "The Daily Rhythm of the Gods",
    "time-desc": "Unlike Western tourist sites, temples run on rigid solar/astrological schedules. They close in the afternoons and open very early in the morning.",
    "time-l1": "Morning Session: Generally 5:00 AM to 12:00 Noon. The first ritual (Vishwaroopa Darshan) happens around 5:30 AM and is highly auspicious.",
    "time-l2": "Afternoon Break: Most major shrines remain closed from 12:00 PM to 4:00 PM. No entries are permitted during this block.",
    "time-l3": "Evening Session: Generally 4:00 PM to 8:30 PM. The final ritual (Arthajama Pooja) is accompanied by rich instrumental music.",
    "time-pro-tip": "Pro Tip:",
    "time-tip-text": "We plan all transit schedules to arrive at destinations by 3:30 PM, allowing pilgrims to rest and refresh before the temple doors open for evening Arati.",
    "th-pooja": "Pooja Name",
    "th-time": "Typical Time",
    "th-signif": "Significance",
    "td-p1": "Suprabhatam",
    "td-s1": "Awakening Ritual",
    "td-p2": "Ushakala Pooja",
    "td-s2": "Morning Blessings",
    "td-p3": "Uchikala Pooja",
    "td-s3": "Noon Offering",
    "td-p4": "Sayarakshai",
    "td-s4": "Sunset Arati",
    "td-p5": "Arthajama Pooja",
    "td-s5": "Night Closure",
    "ticket-title": "Online Pre-Booking Guidelines",
    "ticket-desc": "To avoid massive crowds and hours of standing, digital tickets should be booked weeks in advance. We handle this integration directly for you.",
    "ticket-l1": "Tirupati Balaji: Special Entry Darshan (Rs. 300) tickets open online 3 months in advance on the official TTD portal. Valid photo ID card is mandatory.",
    "ticket-l2": "Srisailam, Sabarimala, Guruvayur: Offer online reservation portals for VIP Darshan, Pujas, and accommodation. Pre-booking saves up to 4 hours.",
    "ticket-l3": "Our Assistance: When you book a yatra with us, our back-office team handles your ticket bookings on the official temple portals.",
    "portal-ttd": "Tirupati TTD Portal",
    "portal-srisailam": "Srisailam Devasthanam",
    "portal-guruvayur": "Guruvayur Devaswom",
    "portal-sabarimala": "Sabarimala Virtual Q",
    "portal-booked": "Pre-booked",
    "sec-test-sub": "Heartwarming Experiences",
    "sec-test-title": "What Devotees Say",
    "test-q1": "\"We sent our elderly parents (aged 74 and 68) on the Navagraha Temple Yatra. We were extremely anxious about their safety and food. Nagalath Dream Vacations was a blessing! The driver was like a son, assisting them up temple steps, and the hotels were spotless and next to the temples. Truly commendable service!\"",
    "test-auth1": "Bengaluru (Parents traveled to Kumbakonam)",
    "test-q2": "\"The Pancha Bhootha Shiva Tour was planned logically without any rush. As a senior citizen with slight knee pain, I appreciated the slow pace. The VIP darshan tickets were arranged beforehand. The driver was patient and knew the local temple rules very well.\"",
    "test-auth2": "Chennai (Retired Bank Manager)",
    "test-q3": "\"Excellent service for families. We booked a private tour of Kerala temples (Guruvayur and Padmanabhaswamy). The vehicle provided was clean and spacious. The team arranged customized pure-vegetarian food without garlic and onion. We will travel with them again.\"",
    "test-auth3": "Mumbai (Travelled with Family)",
    "sec-faq-sub": "Got Questions?",
    "sec-faq-title": "Frequently Asked Questions",
    "faq-q1": "How do you customize the yatra routes? Can we add specific temples?",
    "faq-a1": "Yes, absolutely. We operate on a customized yatra model. The planner on our website gives us your basic interest (e.g. Navagraha, Shiva, or general). Once you submit, our expert coordinates with you via WhatsApp to add or remove specific temples, change night stay locations, and adjust timings according to your spiritual purpose.",
    "faq-q2": "How do you support senior citizens who have physical limitations?",
    "faq-a2": "We prioritize senior care at every level. We pre-book ground floor rooms or rooms close to elevator shafts. In major temples with long pathways, we pre-arrange wheelchair attendants. Our vehicles have low steps and are sanitised. We schedule tours at a slow, leisurely pace so they are not exhausted.",
    "faq-q3": "Do you book the temple VIP darshan tickets on our behalf?",
    "faq-a3": "Yes. For major temples requiring online pre-booked tickets (such as Tirupati Special Entry, Srisailam, Sabarimala, or Guruvayur VIP slots), our back-office team coordinates with you, gathers your ID details, and books official tickets on the respective government temple portals as part of your tour package. Note that booking is subject to availability of government slots.",
    "faq-q4": "What are your guidelines regarding food during the pilgrimage?",
    "faq-a4": "We ensure that our travelers eat only at verified, clean, pure-vegetarian restaurants serving freshly cooked South Indian meals. We cater to specific dietary requirements such as Jain food (no onion/garlic), diabetic-friendly (less rice/sugars, custom rotis), or salt-restricted meals if you specify them in your planner details.",
    "faq-q5": "How does the WhatsApp coordination process work?",
    "faq-a5": "Once you fill out the Yatra Planner form and click \"Discuss on WhatsApp\", a pre-filled message detailing all your selected choices is generated. You will be redirected to WhatsApp to send this message directly to our coordination number. One of our human tour experts (no bots!) will reply to you within minutes to finalize dates, hotels, vehicle class, and temple rituals.",
    "footer-desc": "Curating purposeful, slow-paced, and authentic spiritual pilgrimage routes across South India. A dedication to comfort, tradition, and divine exploration.",
    "foot-hdr-circuits": "Divine Circuits",
    "foot-hdr-resources": "Devotee Resources",
    "foot-hdr-contact": "Get in Touch",
    "foot-contact-loc": "Mylapore Temple Street, Chennai, Tamil Nadu - 600004",
    "footer-copyright": "© 2026 Nagalath Dream Vacations. All Rights Reserved. Inspired by vihartours.org. Crafted with 💛 for spiritual pilgrims.",
    "foot-privacy": "Privacy Policy",
    "foot-terms": "Terms of Service"
  },
  ta: {
    "doc-title": "நகலத் யாத்ரா | தென்னிந்திய ஆன்மீகத் திருத்தலங்கள் சுற்றுலாத் திட்டமிடுபவர்",
    "nav-circuits": "புனித யாத்திரைகள்",
    "nav-packages": "யாத்திரை கட்டணங்கள்",
    "nav-planner": "யாத்திரை திட்டமிடுபவர்",
    "nav-senior-care": "முதியோர் கவனிப்பு",
    "nav-temple-guide": "ஆலய வழிகாட்டி",
    "nav-faqs": "கேள்விகள்",
    "nav-plan-now": "திட்டமிடுக",
    "sec-packages-sub": "மதிப்பிடப்பட்ட கட்டணம்",
    "sec-packages-title": "தோராயமான யாத்திரை தொகுப்புகள்",
    "sec-packages-desc": "பயண வசதி வாரியாக எங்களின் கட்டண விவரங்களை இங்கே பார்க்கலாம். இறுதி கட்டணம் உங்களின் தனிப்பட்ட வழித்தடம் மற்றும் பூஜைகளை பொறுத்தது.",
    "pkg-std-badge": "அடிப்படை வசதி",
    "pkg-std-title": "ஸ்டாண்டர்ட் யாத்திரை",
    "pkg-std-price": "3,500",
    "pkg-period": "/ நாள் / யாத்ரீகர்",
    "pkg-std-desc": "அனைத்து அடிப்படை வசதிகளுடன் கூடிய நிம்மதியான ஆன்மீகப் பயணம்.",
    "pkg-f-hotel-3": "3-ஸ்டார் ஏசி ஹோட்டல் தங்குமிடம்",
    "pkg-f-car-sedan": "ஏசி செடான் கார் (டிசையர்/எட்டியோஸ்)",
    "pkg-f-food-std": "சுத்தமான சைவ உணவு (காலை & இரவு)",
    "pkg-f-ticket-std": "ஆலய தரிசன வழிகாட்டுதல்",
    "pkg-f-support-24": "24/7 தொலைபேசி வழி உதவி",
    "pkg-btn-select": "தேர்வு செய்க",
    "pkg-prem-badge": "பெரும்பாலானோர் தேர்வு செய்வது",
    "pkg-prem-title": "பிரீமியம் யாத்திரை",
    "pkg-prem-price": "5,500",
    "pkg-prem-desc": "முதியோர்களுக்கு மிகவும் ஏற்றது, சொகுசான வாகன வசதி மற்றும் சிறப்பு சேவைகள் கொண்டது.",
    "pkg-f-hotel-4": "4-ஸ்டார் / பாரம்பரிய சொகுசு ஹோட்டல்கள்",
    "pkg-f-car-suv": "ஏசி இன்னோவா கிரிஸ்டா (சொகுசு பயணம்)",
    "pkg-f-food-prem": "சைவ உணவு (காலை, மதியம், இரவு)",
    "pkg-f-senior-priority": "முதியோர்களுக்கான சிறப்பு வரிசை & தரிசன உதவி",
    "pkg-f-driver-guide": "அனுபவம் வாய்ந்த வழிகாட்டி-ஓட்டுநர்",
    "pkg-lux-badge": "முழுமையான ஆன்மீக அனுபவம்",
    "pkg-lux-title": "லக்ஸரி வி.ஐ.பி யாத்திரை",
    "pkg-lux-price": "8,500",
    "pkg-lux-desc": "5-ஸ்டார் தங்குமிடம், வி.ஐ.பி தரிசனம் மற்றும் தனிப்பட்ட உதவியாளருடன் கூடிய பிரத்யேக ஆன்மீகப் பயணம்.",
    "pkg-f-hotel-5": "5-ஸ்டார் சொகுசு விடுதிகள் / அரண்மனைகள்",
    "pkg-f-car-luxury": "சொகுசு எஸ்.யு.வி வாகனம்",
    "pkg-f-food-diet": "உடல்நலத்திற்கு ஏற்ற தனிப்பயனாக்கப்பட்ட சைவ உணவு",
    "pkg-f-vip-darshan": "வி.ஐ.பி விரைவு தரிசனம் & சிறப்பு பூஜைகள்",
    "pkg-f-personal-helper": "உடன் வரும் தனிப்பட்ட உதவியாளர்",
    "hero-badge": "ஆன்மீக யாத்திரை சேவைகள்",
    "hero-title": "ஆன்மா நனையும் தெய்வீக யாத்திரை பயணம்",
    "hero-subtitle": "தென்னிந்தியாவின் புனிதமான ஆலயங்களுக்கு தனிப்பயனாக்கப்பட்ட யாத்திரைகள். குடும்பங்களுக்காகவும் முதியோர்களின் வசதிக்காகவும் பிரத்யேகமாக வடிவமைக்கப்பட்டது.",
    "hero-btn-journey": "ஆன்மீக பயணத்தைத் தொடங்குங்கள்",
    "hero-btn-circuits": "புனித யாத்திரைகளை ஆராயுங்கள்",
    "hero-feat-routes": "திட்டமிடப்பட்ட வழித்தடங்கள்",
    "hero-feat-senior": "முதியோர்களுக்கான முன்னுரிமை",
    "hero-feat-whatsapp": "வாட்ஸ்அப் வழி திட்டமிடல்",
    "stats-yatras": "ஏற்பாடு செய்யப்பட்ட யாத்திரைகள்",
    "stats-temples": "வழிகாட்டப்பட்ட ஆலயங்கள்",
    "stats-seniors": "மகிழ்ச்சியான முதியோர்கள்",
    "stats-itineraries": "தனிப்பயனாக்கப்பட்ட திட்டங்கள்",
    "sec-planner-sub": "தனிப்பயனாக்கப்பட்ட பயணத் திட்டமிடுபவர்",
    "sec-planner-title": "உங்கள் புனித யாத்திரையை திட்டமிடுங்கள்",
    "sec-planner-desc": "உங்கள் தனிப்பயனாக்கப்பட்ட ஆலய யாத்திரையை உருவாக்குங்கள். உங்கள் பயண விருப்பங்களை எங்களுடன் பகிர்ந்து கொள்ளுங்கள், நாங்கள் உங்களுக்கான பயணத்திட்டத்தை வடிவமைப்போம்.",
    "step-label-1": "யாத்திரை நோக்கம்",
    "step-label-2": "வழித்தடம் & தேதிகள்",
    "step-label-3": "வசதி & கவனிப்பு",
    "step-label-4": "பூஜை விருப்பங்கள்",
    "step-label-5": "முடிவு செய்தல்",
    "step1-title": "உங்கள் யாத்திரையின் முக்கிய நோக்கம் என்ன?",
    "step1-desc": "உங்கள் ஆன்மீக பயணத்திற்கு மிகவும் பொருத்தமான நோக்கத்தைத் தேர்ந்தெடுக்கவும்.",
    "purpose-gen-title": "பொதுவான யாத்திரை",
    "purpose-gen-desc": "ஆசீர்வாதங்களைப் பெறவும், வரலாற்றுச் சிறப்புமிக்க கோயில்களைத் தரிசிக்கவும், அமைதியான வழிபாட்டை மேற்கொள்ளவும்.",
    "purpose-rem-title": "பரிகார பூஜை & தர்பணம்",
    "purpose-rem-desc": "ஜோதிட பரிகாரங்கள், ஹோமங்கள், மற்றும் இராமேஸ்வரம் போன்ற இடங்களில் முன்னோர்களுக்கு தர்பணம் செய்தல்.",
    "purpose-shiva-title": "சிவன் பஞ்சபூத ஸ்தலங்கள்",
    "purpose-shiva-desc": "மண், நீர், நெருப்பு, காற்று, மற்றும் ஆகாயம் ஆகியவற்றைக் குறிக்கும் ஐந்து சிவ ஸ்தலங்களைத் தரிசித்தல்.",
    "purpose-murugan-title": "அறுபடை வீடு யாத்திரை",
    "purpose-murugan-desc": "தமிழ்நாட்டின் பல்வேறு பகுதிகளில் அமைந்துள்ள முருகப் பெருமானின் ஆறு புனித வீடுகளுக்குச் செல்லும் ஆன்மீகப் பயணம்.",
    "btn-next": "அடுத்த படி",
    "btn-back": "பின்னால்",
    "step2-title": "நீங்கள் எங்கிருந்து தொடங்குகிறீர்கள், எத்தனை நாட்கள்?",
    "step2-desc": "புறப்படும் இடம் மற்றும் பயணக் காலத்தை வரையறுக்கவும்.",
    "lbl-start-city": "புறப்படும் நகரம்",
    "lbl-duration": "யாத்திரை காலம்",
    "opt-dur-short": "3 முதல் 5 நாட்கள் வரை (குறுகிய பயணம்)",
    "opt-dur-std": "5 முதல் 7 நாட்கள் வரை (சாதாரண பயணம்)",
    "opt-dur-comp": "7 முதல் 10 நாட்கள் வரை (விரிவான பயணம்)",
    "opt-dur-long": "10 நாட்களுக்கு மேல் (முழு தென்னிந்திய யாத்திரை)",
    "lbl-date": "யாத்திரைக்கான தேதி",
    "lbl-target-states": "வழித்தட மாநிலங்கள்",
    "state-tn": "தமிழ்நாடு",
    "state-kl": "கேரளா",
    "state-ka": "கர்நாடகா",
    "state-ap": "ஆந்திரா/தெலுங்கானா",
    "step3-title": "யாத்ரீகர்கள் & வசதி வகுப்புகள்",
    "step3-desc": "யாத்ரீகர்களின் எண்ணிக்கை மற்றும் தங்கும் விடுதி வசதிகளைத் தேர்ந்தெடுக்கவும்.",
    "lbl-pilgrim-count": "யாத்ரீகர்களின் எண்ணிக்கை",
    "lbl-travel-standard": "பயண வசதிகள்",
    "tier-std-title": "சாதாரண வகுப்பு",
    "tier-std-desc": "3-நட்சத்திர ஹோட்டல், ஏசி செடான் கார்",
    "tier-prem-title": "சிறப்பு வகுப்பு (Premium)",
    "tier-prem-desc": "4-நட்சத்திர ஹோட்டல், இன்னோவா கார்",
    "tier-lux-title": "வி.ஐ.பி சொகுசு வகுப்பு",
    "tier-lux-desc": "5-நட்சத்திர ஹோட்டல், வி.ஐ.பி தரிசனம், எஸ்யூவி கார்",
    "senior-check-title": "முதியோர்கள் உங்களுடன் பயணம் செய்கிறார்களா?",
    "senior-check-desc": "முதியோர்களுக்கான பிரத்யேக வசதிகள், மெதுவான பயணம் மற்றும் தரைத்தள அறைகளைப் பெற இதை ஆன் செய்யவும்.",
    "senior-sub-options-title": "தேவையான முதியோர் உதவி வசதிகள்:",
    "senior-opt-rooms": "தரைத்தள அறைகள் / லிப்ட் வசதி உள்ள ஹோட்டல்",
    "senior-opt-wheelchair": "கோயில் நுழைவாயிலில் சக்கர நாற்காலி (Wheelchair) வசதி",
    "senior-opt-breaks": "மெதுவான பயணம் (அடிக்கடி ஓய்வு இடைவேளைகளுடன்)",
    "senior-opt-helper": "கோயில் நுழைவாயில் வரை ஓட்டுநர் அல்லது உதவியாளர் உடன் வருதல்",
    "step4-title": "சிறப்பு பூஜைகள் & வேண்டுதல்கள்",
    "step4-desc": "உங்கள் யாத்திரையின் போது சிறப்பு வழிபாடுகள் அல்லது முன்பதிவுகளை மேற்கொள்ள வேண்டுமா?",
    "lbl-pooja-needs": "தேவைப்படும் பூஜை வசதிகள்:",
    "pooja-vip-title": "வி.ஐ.பி விரைவு தரிசனம்",
    "pooja-vip-desc": "ஆன்லைன் முன்பதிவு வசதி உள்ள கோயில்களில் நீண்ட வரிசைகளைத் தவிர்த்தல்.",
    "pooja-arch-title": "அர்ச்சனை / அபிஷேகம்",
    "pooja-arch-desc": "குடும்ப உறுப்பினர்களின் பெயர்களில் அர்ச்சனை அல்லது அபிஷேக நேரத்தை முன்பதிவு செய்தல்.",
    "pooja-homa-title": "பரிகார ஹோமங்கள்",
    "pooja-homa-desc": "நவக்கிரக தோஷ நிவர்த்தி மற்றும் பிற சிறப்பு ஹோமங்கள்.",
    "pooja-ancestral-title": "பித்ரு தர்பணம்",
    "pooja-ancestral-desc": "புண்ணிய தீர்த்தங்களில் முன்னோர்களுக்குச் செய்யப்படும் வழிபாடுகள்.",
    "lbl-custom-requests": "கூடுதல் கோயில் தேவைகள் அல்லது குறிப்புகள் (விருப்பம்)",
    "placeholder-custom-notes": "பட்டியலில் இல்லாத கோயில்களை சேர்க்க வேண்டுமா அல்லது சைவ உணவு போன்ற சிறப்புத் தேவைகள் உள்ளதா என்பதை எழுதவும்...",
    "btn-review-itinerary": "பயணத் திட்டத்தை சரிபார்க்கவும்",
    "step5-title": "உங்கள் தனிப்பயனாக்கப்பட்ட யாத்திரை சுருக்கம்",
    "step5-desc": "உங்கள் தேர்வுகளைச் சரிபார்க்கவும். எங்கள் வாட்ஸ்அப் ஒருங்கிணைப்பாளருடன் உடனடியாகத் தொடர்பு கொள்ள 'வாட்ஸ்அப்பில் விவாதிக்கவும்' என்பதை கிளிக் செய்யவும்.",
    "sum-lbl-purpose": "யாத்திரை நோக்கம்",
    "sum-lbl-start": "புறப்படும் இடம்",
    "sum-lbl-duration": "யாத்திரை காலம்",
    "sum-lbl-date": "யாத்திரை தேதி",
    "sum-lbl-states": "வழித்தட மாநிலங்கள்",
    "sum-lbl-pilgrims": "பயணிகள் எண்ணிக்கை",
    "sum-lbl-tier": "பயண வசதி வகுப்பு",
    "sum-lbl-seniors": "முதியோர் உதவி",
    "sum-lbl-poojas": "கோரப்பட்ட பூஜைகள்:",
    "sum-lbl-notes": "சிறப்புக் குறிப்புகள்:",
    "btn-submit-wa": "வாட்ஸ்அப் மூலம் விவாதித்து உறுதி செய்க",
    "or-submit-email": "அல்லது மின்னஞ்சல் மூலம் சமர்ப்பிக்கவும்",
    "placeholder-name": "உங்கள் பெயர்",
    "placeholder-phone": "அலைபேசி எண்",
    "btn-submit-email": "விசாரணை கோரிக்கையை அனுப்பவும்",
    "sec-circuits-sub": "புண்ணிய பூமிகள்",
    "sec-circuits-title": "புனித வழித்தடங்களை ஆராயுங்கள்",
    "sec-circuits-desc": "அதிகபட்ச ஆன்மீக அனுபவம், புவியியல் ரீதியான எளிமை மற்றும் வசதியான பயணத்திற்காக இந்த வழித்தடங்களை நாங்கள் வடிவமைத்துள்ளோம்.",
    "filter-all": "அனைத்து பகுதிகள்",
    "filter-tn": "தமிழ்நாடு",
    "filter-kl": "கேரளா",
    "filter-ka": "கர்நாடகா",
    "filter-ap": "ஆந்திர பிரதேசம்",
    "c1-badge": "சிவன் ஸ்தலம்",
    "c1-name-img": "பஞ்சபூத ஸ்தலங்கள்",
    "c1-duration": "7 நாட்கள் / 6 இரவுகள்",
    "c1-title": "சிவன் பஞ்சபூத ஸ்தலங்கள்",
    "c1-summary": "நிலம், நீர், நெருப்பு, காற்று, மற்றும் ஆகாயம் ஆகியவற்றைக் குறிக்கும் ஐந்து புகழ்பெற்ற தென்னிந்திய சிவத்தலங்களை தரிசிக்கும் ஆன்மீகப் பயணம்.",
    "c1-hl1": "சிதம்பரம் தில்லை நடராஜர் (ஆகாயம்)",
    "c1-hl2": "திருவண்ணாமலை அருணாசலேஸ்வரர் (நெருப்பு)",
    "c1-hl3": "காளஹஸ்தி (காற்று) & காஞ்சிபுரம் (நிலம்)",
    "c2-badge": "ஜோதிட யாத்திரை",
    "c2-name-img": "நவக்கிரக கோயில்கள்",
    "c2-duration": "4 நாட்கள் / 3 இரவுகள்",
    "c2-title": "கும்பகோணம் நவக்கிரக யாத்திரை",
    "c2-summary": "கும்பகோணத்தைச் சுற்றியுள்ள ஒன்பது கிரகக் கோயில்களையும் புவியியல் ரீதியாக மிகச் சரியான வரிசையில் தரிசித்து கிரக தோஷங்களை நிவர்த்தி செய்யும் யாத்திரை.",
    "c2-hl1": "சூரியனார் கோவில் (சூரியன்)",
    "c2-hl2": "திங்களூர் (சந்திரன்) & வைத்தீஸ்வரன் கோவில் (செவ்வாய்)",
    "c2-hl3": "திருநள்ளாறு தர்பாரண்யேஸ்வரர் (சனி)",
    "c3-badge": "முருகன் பக்தி",
    "c3-name-img": "அறுபடை வீடுகள்",
    "c3-duration": "6 நாட்கள் / 5 இரவுகள்",
    "c3-title": "அறுபடை வீடு யாத்திரை",
    "c3-summary": "முருகப் பெருமானின் ஆறு புனித முகாம்களைத் தரிசித்து, தமிழ்நாட்டின் அழகிய மலைக்கோயில்களின் சிறப்பை உணரும் தெய்வீகப் பயணம்.",
    "c3-hl1": "திருப்பரங்குன்றம் & அழகர்கோவில்",
    "c3-hl2": "திருச்செந்தூர் சுப்பிரமணிய சுவாமி கோயில்",
    "c3-hl3": "பழநி, சுவாமிமலை & பழமுதிர்சோலை",
    "c4-badge": "பாரம்பரியம் & அமைதி",
    "c4-name-img": "கேரளா ஆலயங்கள்",
    "c4-duration": "5 நாட்கள் / 4 இரவுகள்",
    "c4-title": "கேரளா ஆன்மீகத் திருத்தலங்கள்",
    "c4-summary": "மர வேலைப்பாடுகள் நிறைந்த பாரம்பரிய கேரளா கோயில் கட்டிடக்கலை, தூய்மையான வழிபாட்டு முறை மற்றும் படகு இல்ல அமைதியை அனுபவியுங்கள்.",
    "c4-hl1": "ஸ்ரீ பத்மநாப சுவாமி கோயில் (திருவனந்தபுரம்)",
    "c4-hl2": "குருவாயூர் ஸ்ரீ கிருஷ்ணர் கோயில்",
    "c4-hl3": "சோட்டாணிக்கரை பகவதி அம்மன் கோயில்",
    "c5-badge": "கடற்கரை & மேற்கு தொடர்ச்சி மலை",
    "c5-name-img": "கர்நாடகா யாத்திரை",
    "c5-duration": "6 நாட்கள் / 5 இரவுகள்",
    "c5-title": "கடலோர கர்நாடகா & மலைநாட்டு ஆலயங்கள்",
    "c5-summary": "மேற்குத் தொடர்ச்சி மலை மற்றும் அரபிக்கடலின் அழகிய கடற்கரைகளை ஒட்டி அமைந்துள்ள வரலாற்றுச் சிறப்புமிக்க ஆன்மீகத் தலங்களின் தரிசனம்.",
    "c5-hl1": "கொல்லூர் மூகாம்பிகை அம்மன் கோயில்",
    "c5-hl2": "தர்மஸ்தலா மஞ்சுநாதர் & குக்கே சுப்பிரமண்யா",
    "c5-hl3": "முருகேஸ்வரா பிரம்மாண்ட சிவன் சிலை & உடுப்பி",
    "c6-badge": "வி.ஐ.பி தரிசனம்",
    "c6-name-img": "ஆந்திரா ஆலயங்கள்",
    "c6-duration": "5 நாட்கள் / 4 இரவுகள்",
    "c6-title": "திருப்பதி பாலாஜி & ஸ்ரீசைலம்",
    "c6-summary": "திருப்பதி ஏழுமலையானின் வி.ஐ.பி விரைவு தரிசனம் மற்றும் மல்லிகார்ஜுன ஜோதிர்லிங்க மலையினை தரிசிக்கும் மிக உன்னதமான ஆன்மீக யாத்திரை.",
    "c6-hl1": "திருமலை திருப்பதி பாலாஜி விரைவு தரிசனம்",
    "c6-hl2": "காளஹஸ்தி ராகு-கேது பரிகார தலம்",
    "c6-hl3": "ஸ்ரீசைலம் மல்லிகார்ஜுனர் ஜோதிர்லிங்கம்",
    "c7-badge": "சிறப்பு யாத்திரை",
    "c7-name-img": "ஷீரடி யாத்திரை",
    "c7-duration": "3 நாட்கள் / 2 இரவுகள்",
    "c7-title": "ஷீரடி ஆன்மீக யாத்திரை",
    "c7-summary": "ஸ்ரீ சாய் பாபாவின் அருள் ஆசிகளைப் பெற இராமநாதபுரத்திலிருந்து புறப்படும் பிரத்யேக ஷீரடி ஆன்மீக யாத்திரை. வி.ஐ.பி தரிசனம், தங்குமிடம் மற்றும் உணவு வசதிகளுடன்.",
    "c7-hl1": "இராமநாதபுரத்திலிருந்து புறப்பாடு",
    "c7-hl2": "சாய் பாபா தரிசனம் & துனி வழிபாடு",
    "c7-hl3": "சுத்தமான சைவ உணவு மற்றும் தங்குமிடம்",
    "filter-north": "வட இந்தியா & தேசியம்",
    "c8-badge": "இமயமலை புனித யாத்திரை",
    "c8-name-img": "அமர்நாத் யாத்திரை",
    "c8-duration": "7 நாட்கள் / 6 இரவுகள்",
    "c8-title": "அமர்நாத் யாத்திரை & காஷ்மீர்",
    "c8-summary": "மாதா வைஷ்ணோ தேவி தரிசனம் மற்றும் ஸ்ரீநகர் சுற்றுலாவை உள்ளடக்கிய அமர்நாத் பனிலிங்க குகைக்கான தெய்வீக இமயமலை யாத்திரை.",
    "c8-hl1": "வைஷ்ணோ தேவி அம்மன் தரிசனம்",
    "c8-hl2": "வி.ஐ.பி ஹெலிகாப்டர் தரிசன டிக்கெட்",
    "c8-hl3": "ஹவுஸ்போட் தங்குதல் & குல்மார்க் சுற்றுலா",
    "c9-badge": "பழமையான பாரம்பரியம்",
    "c9-name-img": "காசி & அயோத்தி",
    "c9-duration": "5 நாட்கள் / 4 இரவுகள்",
    "c9-title": "அயோத்தி, காசி & கயா யாத்திரை",
    "c9-summary": "அயோத்தி ராமர் கோயில், காசி விஸ்வநாதர் கங்கை ஆரத்தி மற்றும் கயாவில் முன்னோர்களின் பிண்ட தான வழிபாடுகளை உள்ளடக்கிய புனித யாத்திரை.",
    "c9-hl1": "காசி விஸ்வநாதர் & கங்கை ஆரத்தி",
    "c9-hl2": "அயோத்தி ஸ்ரீ ராமர் கோயில் தரிசனம்",
    "c9-hl3": "கயா விஷ்ணு பாதம் பிண்ட தானம்",
    "c10-badge": "விமானத் தொகுப்பு",
    "c10-name-img": "ஷீரடி விமான யாத்திரை",
    "c10-duration": "2 நாட்கள் / 1 இரவு",
    "c10-title": "ஷீரடி விரைவு விமான யாத்திரை",
    "c10-summary": "சென்னையிலிருந்து ஷீரடிக்கு விமானம் மூலம் சென்று சாய் பாபாவை தரிசனம் செய்ய உதவும் எளிய மற்றும் சொகுசான விரைவுத் தொகுப்பு.",
    "c10-hl1": "இருவழி விமான டிக்கெட்டுகள்",
    "c10-hl2": "ஸ்ரீ சாய் பாபா சமாதி வி.ஐ.பி தரிசனம்",
    "c10-hl3": "சொகுசான தங்குமிடம் & வாகன வசதி",
    "btn-view-itinerary": "பயண விவரம்",
    "btn-book-circuit": "யாத்திரை முன்பதிவு",
    "sec-senior-sub": "அன்பான கவனிப்பு",
    "sec-senior-title": "முதியோருக்கு முன்னுரிமை: பாதுகாப்பான யாத்திரை",
    "sec-senior-desc": "ஆன்மீகப் பயணங்கள் முதியோர்களுக்கும் பெற்றோர்களுக்கும் உடல் ரீதியாக கடினமாக இருக்கும் என்பதை நாங்கள் அறிவோம். எனவே தான் எங்களது யாத்திரைகள் மிக மெதுவாகவும், வசதியாகவும் திட்டமிடப்படுகின்றன.",
    "bubble-slow": "மெதுவான பயணம்",
    "bubble-wheelchair": "சக்கர நாற்காலி உதவி",
    "bubble-hotel": "அருகிலுள்ள ஹோட்டல்கள்",
    "bubble-food": "சைவ உணவு வசதி",
    "care-f1-title": "VIP தரிசனம் & சக்கர நாற்காலி உதவி",
    "care-f1-desc": "நீண்ட நேரம் நிற்பதைத் தவிர்க்க கோயில்களில் சக்கர நாற்காலிகள் மற்றும் வி.ஐ.பி விரைவு தரிசன டிக்கெட்டுகளை ஏற்பாடு செய்கிறோம்.",
    "care-f2-title": "கோயிலுக்கு அருகிலுள்ள தரைத்தள அறைகள்",
    "care-f2-desc": "நாங்கள் ஏற்பாடு செய்யும் ஹோட்டல்கள் கோயில் கோபுரங்களுக்கு மிக அருகிலேயே இருக்கும். மேலும் தரைத்தள அறைகளை முன்பதிவு செய்கிறோம்.",
    "care-f3-title": "குறைந்த தரைமட்ட வசதியான வாகனங்கள்",
    "care-f3-desc": "சுலபமாக ஏறி இறங்கக்கூடிய இன்னோவா போன்ற சொகுசு வாகனங்கள் அனுபவம் வாய்ந்த ஓட்டுநர்களுடன் இயக்கப்படுகின்றன.",
    "care-f4-title": "தூய்மையான சைவ சாத்விக உணவுகள்",
    "care-f4-desc": "பூண்டு மற்றும் வெங்காயம் இல்லாத உணவு அல்லது நீரிழிவு நோயாளிகளுக்கான சிறப்பு உணவுகளைத் தூய்மையான முறையில் வழங்குகிறோம்.",
    "sec-guide-sub": "ஆன்மீக அறிவுக்களஞ்சியம்",
    "sec-guide-title": "ஆலய வழிமுறைகள் & நெறிமுறைகள்",
    "sec-guide-desc": "தென்னிந்திய ஆலயங்களுக்குச் செல்லும் போது கடைபிடிக்க வேண்டிய பாரம்பரிய உடை கட்டுப்பாடுகள் மற்றும் பூஜா வழிமுறைகளின் தொகுப்பு.",
    "tab-hdr-dress": "உடை கட்டுப்பாடு",
    "tab-hdr-timings": "கோயில் நேரங்கள்",
    "tab-hdr-darshan": "ஆன்லைன் டிக்கெட் முன்பதிவு",
    "dress-title": "ஆலய உடை கட்டுப்பாடுகள்",
    "dress-desc": "தென்னிந்திய கோயில்களில் பாரம்பரிய ஆன்மீக தூய்மை பேணப்படுகிறது. எனவே உடை கட்டுப்பாடுகளைப் பின்பற்றுவது கட்டாயமாகும்.",
    "dress-l1": "ஆண்களுக்கு: வேஷ்டி (முண்டு) அல்லது பைஜாமா மற்றும் மேல் துண்டு. ஜீன்ஸ், பேண்ட்ஸ், அரக்கால் பேண்ட் மற்றும் லுங்கிகளுக்கு அனுமதியில்லை. கேரளா கோயில்களில் ஆண்கள் சட்டை அணியக் கூடாது.",
    "dress-l2": "பெண்களுக்கு: புடவை, தாவணி அல்லது துப்பட்டாவுடன் கூடிய சுடிதார். ஜீன்ஸ், இறுக்கமான உடைகள் மற்றும் ஸ்லீவ்லெஸ் உடைகளுக்கு அனுமதியில்லை.",
    "dress-l3": "மின்னணு சாதனங்கள்: மொபைல் போன்கள், கேமராக்கள், ஸ்மார்ட் வாட்ச்கள் கோயிலுக்குள் கொண்டு செல்ல தடை விதிக்கப்பட்டுள்ளது.",
    "proto-card-title": "செய்ய வேண்டியவை & தவிர்க்க வேண்டியவை",
    "proto-do-1": "மென்மையான பருத்தி (Cotton) ஆடைகளை அணியுங்கள்.",
    "proto-do-2": "கோயிலுக்குள் நுழையும் முன் கை, கால்களைக் கழுவுங்கள்.",
    "proto-dont-1": "உள்ளே புகைப்படம் அல்லது வீடியோ எடுக்கக் கூடாது.",
    "proto-dont-2": "தோல் பெல்ட்கள், பைகள் மற்றும் போன்களைத் தவிர்க்கவும்.",
    "time-title": "ஆலயங்களின் தினசரி கால அட்டவணை",
    "time-desc": "தென்னிந்திய கோயில்கள் சூரிய/ஜோதிட சுழற்சி நேரங்களின் அடிப்படையில் இயங்குகின்றன. மதிய வேளையில் மூடப்பட்டு அதிகாலையிலேயே திறக்கப்படும்.",
    "time-l1": "காலை வேளை: பொதுவாக காலை 5:00 மணி முதல் மதியம் 12:00 மணி வரை. காலை 5:30 மணிக்கு நடைபெறும் விஸ்வரூப தரிசனம் மிகவும் விசேஷமானது.",
    "time-l2": "மதிய ஓய்வு நேரம்: மதியம் 12:00 மணி முதல் மாலை 4:00 மணி வரை கோயில்கள் மூடப்பட்டிருக்கும்.",
    "time-l3": "மாலை வேளை: மாலை 4:00 மணி முதல் இரவு 8:30 மணி வரை தரிசனம் நடைபெறும்.",
    "time-pro-tip": "முக்கிய குறிப்பு:",
    "time-tip-text": "மாலை தரிசனம் தொடங்குவதற்கு முன்பே பயணிகள் தங்கி ஓய்வெடுக்கும் வகையில் எங்களது பயணங்களை திட்டமிடுகிறோம்.",
    "th-pooja": "பூஜை பெயர்",
    "th-time": "நேரம்",
    "th-signif": "விசேஷம்",
    "td-p1": "சுப்ரபாதம்",
    "td-s1": "ஆலய விழிப்பு பூஜை",
    "td-p2": "உஷாகால பூஜை",
    "td-s2": "காலை வழிபாடு",
    "td-p3": "உச்சிகால பூஜை",
    "td-s3": "மதிய நைவேத்தியம்",
    "td-p4": "சாயரக்ஷை",
    "td-s4": "மாலை தீபாராதனை",
    "td-p5": "அர்த்தஜாம பூஜை",
    "td-s5": "நள்ளிரவு நடை சாத்துதல்",
    "ticket-title": "ஆன்லைன் தரிசன டிக்கெட் முன்பதிவு",
    "ticket-desc": "கூட்ட நெரிசலைத் தவிர்க்கவும், மணிக்கணக்கில் காத்திருப்பதைத் தடுக்கவும் முன்கூட்டியே டிக்கெட் முன்பதிவு செய்வது அவசியம்.",
    "ticket-l1": "திருப்பதி பாலாஜி: ரூ.300 சிறப்பு தரிசன டிக்கெட்டுகள் 3 மாதங்களுக்கு முன்பே ஆன்லைனில் வெளியிடப்படும். இதற்கு ஆதார் அட்டை கட்டாயமாகும்.",
    "ticket-l2": "ஸ்ரீசைலம், சபரிமலை, குருவாயூர்: வி.ஐ.பி தரிசனம் மற்றும் வழிபாடுகளுக்கு ஆன்லைன் போர்ட்டல் மூலம் முன்பதிவு செய்யலாம்.",
    "ticket-l3": "எங்கள் உதவி: நீங்கள் எங்களிடம் யாத்திரை முன்பதிவு செய்யும் போது, அரசு கோயில்களின் ஆன்லைன் டிக்கெட்டுகளை எங்கள் குழுவே உங்களுக்கு முன்பதிவு செய்து தரும்.",
    "portal-ttd": "திருப்பதி தேவஸ்தான இணையதளம்",
    "portal-srisailam": "ஸ்ரீசைலம் தேவஸ்தானம்",
    "portal-guruvayur": "குருவாயூர் தேவஸ்வம்",
    "portal-sabarimala": "சபரிமலை ஆன்லைன் போர்டல்",
    "portal-booked": "முன்பதிவு செய்யப்பட்டது",
    "sec-test-sub": "உண்மையான அனுபவங்கள்",
    "sec-test-title": "பக்தர்களின் நெகிழ்ச்சியான கருத்துக்கள்",
    "test-q1": "\"எங்களது வயது முதிர்ந்த பெற்றோர்களை கும்பகோணம் நவக்கிரக யாத்திரைக்கு அனுப்பினோம். அவர்களின் பாதுகாப்பு மற்றும் உணவு பற்றி மிகவும் பயந்தோம். ஆனால் நகலத் யாத்ரா ஒரு வரப்பிரசாதம்! ஓட்டுநர் ஒரு மகன் போல இருந்து அவர்களை கவனித்துக் கொண்டார். ஹோட்டல்கள் அனைத்தும் தூய்மையாகவும் கோயிலுக்கு அருகிலும் இருந்தன.\"",
    "test-auth1": "பெங்களூரு (பெற்றோர்கள் கும்பகோணம் பயணம் செய்தனர்)",
    "test-q2": "\"சிவன் பஞ்சபூத ஸ்தல யாத்திரை எந்த ஒரு அவசரமும் இல்லாமல் மிகவும் நிதானமாக திட்டமிடப்பட்டது. எனது கால் வலிக்கு ஏற்றவாறு மெதுவான பயணமாக அமைந்தது. வி.ஐ.பி தரிசன டிக்கெட்டுகள் முன்கூட்டியே ஏற்பாடு செய்யப்பட்டிருந்தன. ஓட்டுநர் மிகவும் பொறுமையானவர்.\"",
    "test-auth2": "சென்னை (ஓய்வுபெற்ற வங்கி அதிகாரி)",
    "test-q3": "\"குடும்பங்களுக்கு சிறந்த சேவை. குருவாயூர் மற்றும் பத்மநாப சுவாமி கோயில்களுக்குச் சென்றோம். எங்களுக்காக வழங்கப்பட்ட வாகனம் மிகவும் சுத்தமாக இருந்தது. எங்களது விருப்பத்திற்கேற்ப வெங்காயம், பூண்டு இல்லாத தூய சைவ உணவு வழங்கப்பட்டது.\"",
    "test-auth3": "மும்பை (குடும்பத்துடன் பயணம் செய்தவர்)",
    "sec-faq-sub": "கேள்விகள் உள்ளதா?",
    "sec-faq-title": "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    "faq-q1": "யாத்திரை வழித்தடங்களை எவ்வாறு மாற்றியமைக்கிறீர்கள்? மற்ற கோயில்களை சேர்க்கலாமா?",
    "faq-a1": "ஆம், நிச்சயமாக. நாங்கள் முற்றிலும் தனிப்பயனாக்கப்பட்ட யாத்திரைகளை வழங்குகிறோம். இணையதளத்தில் உங்கள் அடிப்படை விருப்பத்தை தேர்வு செய்தவுடன், எங்கள் ஒருங்கிணைப்பாளர் உங்களுடன் வாட்ஸ்அப்பில் பேசி நீங்கள் விரும்பும் கோயில்களைச் சேர்த்து புதிய பயணத்திட்டத்தை அமைத்துத் தருவார்.",
    "faq-q2": "உடல்நலக் குறைபாடுள்ள முதியோர்களை எவ்வாறு ஆதரிக்கிறீர்கள்?",
    "faq-a2": "முதியோர் நலனில் நாங்கள் மிகுந்த அக்கறை காட்டுகிறோம். தரைத்தள அறைகள் அல்லது லிப்ட் உள்ள அறைகளை முன்பதிவு செய்கிறோம். பெரிய கோயில்களில் சக்கர நாற்காலி உதவியாளர்களை ஏற்பாடு செய்கிறோம். எங்களது வாகனங்கள் அனைத்தும் எளிதாக ஏறி இறங்கும் வகையில் இருக்கும்.",
    "faq-q3": "கோயில் வி.ஐ.பி தரிசன டிக்கெட்டுகளை நீங்கள் முன்பதிவு செய்கிறீர்களா?",
    "faq-a3": "ஆம். திருப்பதி, ஸ்ரீசைலம், சபரிமலை போன்ற கோயில்களுக்கான வி.ஐ.பி மற்றும் சிறப்பு தரிசன டிக்கெட்டுகளை உங்களின் அடையாள அட்டையைப் பெற்று எங்கள் குழுவே ஆன்லைனில் முன்பதிவு செய்து தரும்.",
    "faq-q4": "யாத்திரையின் போது உணவிற்கான வழிமுறைகள் என்னென்ன?",
    "faq-a4": "எங்கள் பயணிகள் தூய்மையான சைவ உணவகங்களில் மட்டுமே சாப்பிடுவதை உறுதி செய்கிறோம். வெங்காயம்/பூண்டு இல்லாத சமண உணவு, நீரிழிவு நோயாளிகளுக்கான உணவு அல்லது குறைந்த உப்பு சேர்க்கப்பட்ட உணவுகள் போன்ற உங்களின் தனிப்பட்ட உணவுத் தேவைகளை நாங்கள் பூர்த்தி செய்கிறோம்.",
    "faq-q5": "வாட்ஸ்அப் மூலம் யாத்திரை திட்டமிடல் எவ்வாறு செயல்படுகிறது?",
    "faq-a5": "நீங்கள் படிவத்தை பூர்த்தி செய்து 'வாட்ஸ்அப்பில் விவாதிக்கவும்' என்பதை கிளிக் செய்தவுடன், உங்களின் அனைத்து தேர்வுகளும் அடங்கிய செய்தி வாட்ஸ்அப்பில் தயாராகும். அதை எங்கள் எண்ணிற்கு அனுப்பியதும், எங்கள் ஆன்மீக பயண ஆலோசகர் உங்களுடன் பேசி பயணத்தை இறுதி செய்வார்.",
    "footer-desc": "தென்னிந்திய ஆன்மீக திருத்தலங்களுக்கு உன்னதமான, மெதுவான மற்றும் உண்மையான பக்தி யாத்திரைகளை ஏற்பாடு செய்கிறோம். பாரம்பரியம், சௌகரியம் மற்றும் ஆன்மீக தேடலுக்கான அர்ப்பணிப்பு.",
    "foot-hdr-circuits": "புனித வழித்தடங்கள்",
    "foot-hdr-resources": "பக்தர்களுக்கான தகவல்கள்",
    "foot-hdr-contact": "தொடர்பு கொள்ள",
    "foot-contact-loc": "மயிலாப்பூர் கோயில் தெரு, சென்னை, தமிழ்நாடு - 600004",
    "footer-copyright": "© 2026 நகலத் ட்ரீம் வெக்கேஷன்ஸ். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை. vihartours.org இன் தத்துவத்தால் ஈர்க்கப்பட்டது.",
    "foot-privacy": "தனியுரிமைக் கொள்கை",
    "foot-terms": "பயன்பாட்டு விதிமுறைகள்"
  },
  // --- WE DEFINE IDENTICAL DATA OBJECTS FOR OTHER LANGUAGES BELOW ---
  te: { // Telugu
    "doc-title": "నగలత్ యాత్ర | ప్రీమియం సౌత్ ఇండియన్ టెంపుల్ టూర్ & పిలిగ్రిమేజ్ ప్లానర్",
    "nav-circuits": "పవిత్ర యాత్రలు",
    "nav-planner": "యాత్రా ప్లానర్",
    "nav-senior-care": "వృద్ధుల సంరక్షణ",
    "nav-temple-guide": "ఆలయ మార్గదర్శి",
    "nav-faqs": "ప్రశ్నలు",
    "nav-plan-now": "ప్లాన్ చేయండి",
    "hero-badge": "దైవిక యాత్ర సేవలు",
    "hero-title": "ఆధ్యాత్మిక సౌత్ ఇండియన్ యాత్రా అనుభూతి",
    "hero-subtitle": "దక్షిణ భారతదేశంలోని పవిత్ర దేవాలయాల ద్వారా అనుకూలీకరించిన యాత్రలు. కుటుంబాల కోసం మరియు ముఖ్యంగా వృద్ధుల కోసం ప్రత్యేక సంరక్షణతో రూపొందించబడింది.",
    "hero-btn-journey": "మీ పవిత్ర యాత్రను ప్రారంభించండి",
    "hero-btn-circuits": "పవిత్ర యాత్రలను చూడండి",
    "hero-feat-routes": "రూపొందించిన మార్గాలు",
    "hero-feat-senior": "వృద్ధులకు ప్రాధాన్యత",
    "hero-feat-whatsapp": "వాట్సాప్ ప్లానింగ్",
    "stats-yatras": "యాత్రలు పూర్తి చేయబడినవి",
    "stats-temples": "మార్గదర్శక దేవాలయాలు",
    "stats-seniors": "సంతృప్తి చెందిన వృద్ధులు",
    "stats-itineraries": "వ్యక్తిగతీకరించిన యాత్రలు",
    "sec-planner-sub": "కస్టమ్ యాత్రా ప్లానర్",
    "sec-planner-title": "మీ పవిత్ర యాత్రను ప్లాన్ చేయండి",
    "sec-planner-desc": "మీ అనుకూలీకరించిన దేవాలయ యాత్రను సృష్టించండి. మీ ప్రాధాన్యతలను మాతో పంచుకోండి, మేము ఒక వ్యక్తిగత యాత్రా ప్రణాళికను తయారు చేస్తాము.",
    "step-label-1": "ఉద్దేశం",
    "step-label-2": "మార్గాలు & తేదీలు",
    "step-label-3": "సౌకర్యం & సంరక్షణ",
    "step-label-4": "పూజల ఎంపిక",
    "step-label-5": "ముగించు",
    "step1-title": "మీ తీర్థయాత్ర యొక్క ముఖ్య ఉద్దేశ్యం ఏమిటి?",
    "step1-desc": "మీ ప్రయాణానికి అత్యంత సరిపోయే ఆధ్యాత్మిక ఉద్దేశ్యాన్ని ఎంచుకోండి.",
    "purpose-gen-title": "సాధారణ తీర్థయాత్ర",
    "purpose-gen-desc": "ఆశీర్వాదాలు పొందండి, చారిత్రక ఆలయాలను సందర్శించండి మరియు ప్రశాంతమైన దర్శనాలను అనుభవించండి.",
    "purpose-rem-title": "పరిహార పూజ & తర్పణం",
    "purpose-rem-desc": "జోషిత పరిహారాలు, హోమాలు మరియు రామేశ్వరంలో పితృ తర్పణాల వంటి ప్రత్యేక పూజలు.",
    "purpose-shiva-title": "శివ పంచభూత స్థలాలు",
    "purpose-shiva-desc": "భూమి, నీరు, అగ్ని, వాయువు మరియు ఆకాశాన్ని సూచించే ఐదు పురాతన శివాలయాల సందర్శన.",
    "purpose-murugan-title": "అరుపడై వీడు యాత్ర",
    "purpose-murugan-desc": "తమిళనాడులోని మురుగన్ దేవుని ఆరు పవిత్ర స్థలాలకు ఆధ్యాత్మిక యాత్ర.",
    "btn-next": "తదుపరి అడుగు",
    "btn-back": "వెనుకకు",
    "step2-title": "మీరు ఎక్కడి నుండి ప్రారంభిస్తారు మరియు ఎన్ని రోజులు?",
    "step2-desc": "ప్రారంభ నగరం మరియు కావలసిన ప్రయాణ వ్యవధిని నిర్ణయించండి.",
    "lbl-start-city": "ప్రారంభ నగరం",
    "lbl-duration": "యాత్రా వ్యవధి",
    "opt-dur-short": "3 నుండి 5 రోజులు (చిన్న మార్గం)",
    "opt-dur-std": "5 నుండి 7 రోజులు (ప్రామాణిక మార్గం)",
    "opt-dur-comp": "7 నుండి 10 రోజులు (సమగ్ర పర్యటన)",
    "opt-dur-long": "10 రోజులకు పైగా (సంపూర్ణ దక్షిణ యాత్ర)",
    "lbl-date": "ప్రయాణ తేదీ",
    "lbl-target-states": "కవర్ చేయవలసిన రాష్ట్రాలు",
    "state-tn": "తమిళనాడు",
    "state-kl": "కేరళ",
    "state-ka": "కర్ణాటక",
    "state-ap": "ఆంధ్ర/తెలంగాణ",
    "step3-title": "యాత్రికులు & సౌకర్యాల ఎంపిక",
    "step3-desc": "ప్రయాణీకుల సంఖ్యను మరియు హోటల్ సౌకర్యాల తరగతిని ఎంచుకోండి.",
    "lbl-pilgrim-count": "యాత్రికుల సంఖ్య",
    "lbl-travel-standard": "ప్రయాణ సౌకర్యాలు",
    "tier-std-title": "సాధారణ తరగతి",
    "tier-std-desc": "3-స్టార్ హోటల్స్, ఏసీ సెడాన్ కార్",
    "tier-prem-title": "ప్రీమియం తరగతి",
    "tier-prem-desc": "4-స్టార్ హోటల్స్, ఇన్నోవా కార్",
    "tier-lux-title": "లగ్జరీ / వీఐపీ",
    "tier-lux-desc": "5-స్టార్ హోటల్స్, వీఐపీ దర్శనం, ఎస్‌యూవీ కార్",
    "senior-check-title": "వృద్ధులు మీతో ప్రయాణిస్తున్నారా?",
    "senior-check-desc": "వృద్ధుల సౌకర్యం కోసం ప్రత్యేక సేవలు, నెమ్మదిగా సాగే ప్రయాణం మరియు కింది అంతస్తుల గదుల కోసం దీనిని ఆన్ చేయండి.",
    "senior-sub-options-title": "కావలసిన వృద్ధుల సహాయ సేవలు:",
    "senior-opt-rooms": "కింది అంతస్తుల గదులు / లిఫ్ట్ సౌకర్యం",
    "senior-opt-wheelchair": "ఆలయ ప్రవేశం వద్ద వీల్‌చైర్ సౌకర్యం",
    "senior-opt-breaks": "నెమ్మదిగా సాగే ప్రయాణం (ఎక్కువ విరామాలతో)",
    "senior-opt-helper": "ఆలయ ప్రవేశం వరకు డ్రైవర్/సహాయకుని రక్షణ",
    "step4-title": "ప్రత్యేక పూజలు & సేవలు",
    "step4-desc": "యాత్ర సమయంలో ప్రత్యేక పూజలు లేదా దర్శన టిక్కెట్లను బుక్ చేయాలా?",
    "lbl-pooja-needs": "కావలసిన పూజా సౌకర్యాలు:",
    "pooja-vip-title": "వీఐపీ శీఘ్ర దర్శనం",
    "pooja-vip-desc": "ఆన్‌లైన్ బుకింగ్ అందుబాటులో ఉన్న ఆలయాలలో క్యూ లైన్లను నివారించడం.",
    "pooja-arch-title": "అర్చన / అభిషేకం",
    "pooja-arch-desc": "కుటుంబ సభ్యుల పేర్ల మీద అభిషేకం లేదా అర్చన సమయాలను బుక్ చేయడం.",
    "pooja-homa-title": "పరిహార హోమాలు",
    "pooja-homa-desc": "గ్రహ దోష నివారణ పూజలు మరియు ఇతర ప్రత్యేక హోమాలు.",
    "pooja-ancestral-title": "పితృ తర్పణాలు",
    "pooja-ancestral-desc": "పుణ్య క్షేత్రాలలో పితృ దేవతలకు పిండ ప్రదానాలు మరియు తర్పణాలు.",
    "lbl-custom-requests": "ఇతర దేవాలయ అవసరాలు లేదా గమనికలు (ఐచ్ఛికం)",
    "placeholder-custom-notes": "పట్టికలో లేని దేవాలయాలను సందర్శించాలనుకుంటే లేదా శాకాహార భోజనం వంటి ఏవైనా ప్రత్యేక అవసరాలు ఉంటే ఇక్కడ రాయండి...",
    "btn-review-itinerary": "యాత్ర వివరాలు చూడండి",
    "step5-title": "మీ అనుకూలీకరించిన యాత్ర సారాంశం",
    "step5-desc": "మీ ఎంపికలను సరిచూసుకోండి. ఆలయ పర్యటన వివరాల కోసం 'వాట్సాప్‌లో మాట్లాడండి' బటన్ క్లిక్ చేయండి.",
    "sum-lbl-purpose": "యాత్ర ఉద్దేశం",
    "sum-lbl-start": "ప్రారంభ నగరం",
    "sum-lbl-duration": "యాత్రా వ్యవధి",
    "sum-lbl-date": "ప్రయాణ తేదీ",
    "sum-lbl-states": "కవర్ చేయవలసిన రాష్ట్రాలు",
    "sum-lbl-pilgrims": "ప్రయాణీకుల సంఖ్య",
    "sum-lbl-tier": "ప్రయాణ సౌకర్యాలు",
    "sum-lbl-seniors": "వృద్ధుల సహాయం",
    "sum-lbl-poojas": "కోరిన పూజలు:",
    "sum-lbl-notes": "ప్రత్యేక గమనికలు:",
    "btn-submit-wa": "వాట్సాప్ ద్వారా మాట్లాడి ఖరారు చేసుకోండి",
    "or-submit-email": "లేదా ఈమెయిల్ ద్వారా సమర్పించండి",
    "placeholder-name": "మీ పేరు",
    "placeholder-phone": "మొబైల్ సంఖ్య",
    "btn-submit-email": "విచారణ అభ్యర్థన పంపండి",
    "sec-circuits-sub": "పవిత్ర స్థలాలు",
    "sec-circuits-title": "పవిత్ర యాత్రా మార్గాలు",
    "sec-circuits-desc": "ఆధ్యాత్మిక అనుభవం, సౌకర్యం మరియు సమయం ఆధారంగా ఈ మార్గాలను నిపుణులతో డిజైన్ చేసాము.",
    "filter-all": "అన్ని ప్రాంతాలు",
    "filter-tn": "తమిళనాడు",
    "filter-kl": "కేరళ",
    "filter-ka": "కర్ణాటక",
    "filter-ap": "ఆంధ్రప్రదేశ్",
    "c1-badge": "శివుని స్థలం",
    "c1-name-img": "పంచభూత స్థలాలు",
    "c1-duration": "7 రోజులు / 6 రాత్రులు",
    "c1-title": "శివ పంచభూత స్థలాలు",
    "c1-summary": "భూమి, నీరు, అగ్ని, వాయువు మరియు ఆకాశాన్ని సూచించే దక్షిణ భారతదేశంలోని ఐదు పురాతన శివాలయాల పవిత్ర సందర్శన మార్గం.",
    "c1-hl1": "చిదంబరం నటరాజ ఆలయం (ఆకాశం)",
    "c1-hl2": "తిరువణ్ణామలై అరుణాచలేశ్వర ఆలయం (అగ్ని)",
    "c1-hl3": "శ్రీకాళహస్తి (వాయువు) & కాంచీపురం (భూమి)",
    "c2-badge": "జ్యోతిష్య యాత్ర",
    "c2-name-img": "నవగ్రహ దేవాలయాలు",
    "c2-duration": "4 రోజులు / 3 రాత్రులు",
    "c2-title": "కుంభకోణం నవగ్రహ ఆలయాల యాత్ర",
    "c2-summary": "కుంభకోణం చుట్టుపక్కల ఉన్న తొమ్మిది గ్రహ ఆలయాలను దర్శించుకుని జాతక దోషాలను నివారించుకునే ఒక పవిత్ర యాత్ర.",
    "c2-hl1": "సూర్యనార్ కోవిల్ (సూర్య ఆలయం)",
    "c2-hl2": "తింగళూరు (చంద్రుడు) & వైతీశ్వరన్ కోవిల్ (కుజుడు)",
    "c2-hl3": "తిరునల్లార్ దర్భారణ్యేశ్వర ఆలయం (శని ఆలయం)",
    "c3-badge": "సుబ్రమణ్య భక్తి",
    "c3-name-img": "అరుపడై వీడు",
    "c3-duration": "6 రోజులు / 5 రాత్రులు",
    "c3-title": "ఆరుపడై వీడు మురుగన్ యాత్ర",
    "c3-summary": "సుబ్రమణ్య స్వామి వారి ఆరు పవిత్ర స్థలాలను దర్శించి, ఆధ్యాత్మిక అనుభూతిని పొందే ఒక దైవిక యాత్ర.",
    "c3-hl1": "తిరుపరంకుండ్రం & అళగర్ కోవిల్",
    "c3-hl2": "తిరుచెందూర్ సుబ్రమణ్య స్వామి తీర ఆలయం",
    "c3-hl3": "పళని, స్వామిమలై & పళముదిర్చోలై",
    "c4-badge": "సాంప్రదాయం & ప్రశాంతత",
    "c4-name-img": "కేరళ ఆలయాలు",
    "c4-duration": "5 రోజులు / 4 రాత్రులు",
    "c4-title": "కేరళ దివ్య క్షేత్రాల యాత్ర",
    "c4-summary": "కేరళ ఆలయాల విశిష్ట శిల్పకళ, నిశ్శబ్ద వాతావరణం మరియు హౌస్‌బోట్ ప్రయాణ అనుభూతిని పొందండి.",
    "c4-hl1": "శ్రీ అనంత పద్మనాభస్వామి ఆలయం (తిరువనంతపురం)",
    "c4-hl2": "గురువాయూర్ శ్రీ కృష్ణ ఆలయం",
    "c4-hl3": "చోట్టానిక్కర భగవతి అమ్మవారి ఆలయం",
    "c5-badge": "సముద్ర తీరం & పశ్చిమ కనుమలు",
    "c5-name-img": "కర్ణాటక యాత్ర",
    "c5-duration": "6 రోజులు / 5 రాత్రులు",
    "c5-title": "కోస్టల్ కర్ణాటక & పశ్చిమ కనుమల ఆలయాలు",
    "c5-summary": "పశ్చిమ కనుమలు మరియు సముద్ర తీరం వెంబడి ఉన్న చారిత్రక ఆధ్యాత్మిక స్థలాల దర్శనం.",
    "c5-hl1": "కొల్లూరు మూకాంబిక అమ్మవారి ఆలయం",
    "c5-hl2": "ధర్మస్థల మంజునాథ స్వామి ఆలయం & కుక్కే సుబ్రమణ్య ఆలయం",
    "c5-hl3": "మురుడేశ్వర్ బృహత్ శివుని విగ్రహం & ఉడుపి",
    "c6-badge": "వీఐపీ దర్శనం",
    "c6-name-img": "ఆంధ్ర ఆలయాలు",
    "c6-duration": "5 రోజులు / 4 రాత్రులు",
    "c6-title": "తిరుపతి బాలాజీ & శ్రీశైలం",
    "c6-summary": "తిరుమల వేంకటేశ్వర స్వామి వారి శీఘ్ర వీఐపీ దర్శనం మరియు ద్వాదశ జ్యోతిర్లింగాలలో ఒకటైన శ్రీశైల మల్లికార్జున స్వామి దర్శనం.",
    "c6-hl1": "తిరుమల తిరుపతి బాలాజీ శీఘ్ర దర్శనం",
    "c6-hl2": "శ్రీకాళహస్తి రాహు కేతు పూజా క్షేత్రం",
    "c6-hl3": "శ్రీశైల మల్లికార్జున స్వామి జ్యోతిర్లింగం",
    "filter-north": "ఉత్తర భారతదేశం & జాతీయం",
    "c8-badge": "హిమాలయ యాత్ర",
    "c8-name-img": "అమర్ నాథ్ యాత్ర",
    "c8-duration": "7 రోజులు / 6 రాత్రులు",
    "c8-title": "అమర్ నాథ్ యాత్ర & కాశ్మీర్",
    "c8-summary": "వైష్ణో దేవి అమ్మవారి దర్శనం, శ్రీనగర్ పర్యటన మరియు అమర్ నాథ్ పవిత్ర మంచు లింగ దర్శనంతో కూడిన హిమాలయ యాత్ర.",
    "c8-hl1": "వైష్ణో దేవి అమ్మవారి దర్శనం",
    "c8-hl2": "అమర్ నాథ్ గుహ వి.ఐ.పి హెలికాప్టర్ దర్శనం",
    "c8-hl3": "హౌస్ బోట్ వసతి & గుల్మార్గ్ పర్యటన",
    "c9-badge": "ఆధ్యాత్మిక వారసత్వం",
    "c9-name-img": "కాశీ & అయోధ్య",
    "c9-duration": "5 రోజులు / 4 రాత్రులు",
    "c9-title": "అయోధ్య, కాశీ & గయ యాత్ర",
    "c9-summary": "అయోధ్య రాముని జన్మస్థలం, కాశీ విశ్వనాథుని ఆలయం మరియు గయలో పితృ కర్మలతో కూడిన అత్యంత పవిత్రమైన యాత్ర.",
    "c9-hl1": "కాశీ విశ్వనాథుడు & గంగా హారతి",
    "c9-hl2": "అయోధ్య శ్రీ రామ మందిర దర్శనం",
    "c9-hl3": "గయ విష్ణు పాదం పితృ తర్పణాలు",
    "c10-badge": "విమాన ప్రయాణం",
    "c10-name-img": "షీర్డీ విమాన యాత్ర",
    "c10-duration": "2 రోజులు / 1 రాత్రి",
    "c10-title": "షీర్డీ శీఘ్ర విమాన యాత్ర",
    "c10-summary": "చెన్నై నుండి షీర్డీకి విమానం ద్వారా వెళ్లి సాయి బాబాను దర్శించుకునే సౌకర్యవంతమైన శీఘ్ర పర్యటన.",
    "c10-hl1": "విమాన టిక్కెట్లు (రాను-పోను)",
    "c10-hl2": "సాయి బాబా సమాధి మందిర వి.ఐ.పి దర్శనం",
    "c10-hl3": "మంచి వసతి & ఏసీ వాహనం",
    "btn-view-itinerary": "యాత్ర ప్రణాళిక",
    "btn-book-circuit": "యాత్ర బుకింగ్",
    "sec-senior-sub": "ఆత్మీయ సంరక్షణ",
    "sec-senior-title": "వృద్ధులకు ప్రాధాన్యత: సురక్షిత ప్రయాణం",
    "sec-senior-desc": "తీర్థయాత్రలు వృద్ధులకు శారీరకంగా శ్రమతో కూడుకున్నవని మాకు తెలుసు. అందువల్ల మా యాత్రలు అత్యంత నిదానంగా మరియు సౌకర్యవంతంగా ప్లాన్ చేయబడతాయి.",
    "bubble-slow": "నెమ్మదిగా ప్రయాణం",
    "bubble-wheelchair": "వీల్‌చైర్ సహాయం",
    "bubble-hotel": "ఆలయ సమీప హోటల్స్",
    "bubble-food": "శాకాహార భోజనం",
    "care-f1-title": "వీఐపీ దర్శనం & వీల్‌చైర్ సహాయం",
    "care-f1-desc": "ఎక్కువ సమయం నిలబడే శ్రమ లేకుండా దేవాలయాలలో వీల్‌చైర్లు మరియు శీఘ్ర వీఐపీ దర్శన టిక్కెట్లను ఏర్పాటు చేస్తాము.",
    "care-f2-title": "ఆలయ సమీపంలో కింది అంతస్తుల గదులు",
    "care-f2-desc": "మా హోటళ్లు ఆలయ గోపురాలకు నడిచే దూరంలో ఉంటాయి. వృద్ధుల కోసం కింది అంతస్తుల గదులను బుక్ చేస్తాము.",
    "care-f3-title": "సులభంగా ఎక్కగలిగే సౌకర్యవంతమైన వాహనాలు",
    "care-f3-desc": "కింది మెట్టు ఉండే ఇన్నోవా వంటి వాహనాలను నైపుణ్యం కలిగిన డ్రైవర్లతో ప్రయాణానికి ఉపయోగిస్తాము.",
    "care-f4-title": "ఉల్లిపాయ, వెల్లుల్లి లేని సాత్విక ఆహారం",
    "care-f4-desc": "పరిశుభ్రమైన శాకాహార హోటళ్లలో సాత్విక భోజనం లేదా వృద్ధుల ఆరోగ్యానికి తగిన ఆహారం అందిస్తాము.",
    "sec-guide-sub": "ఆధ్యాత్మిక మార్గదర్శి",
    "sec-guide-title": "ఆలయ నియమాలు & నిబంధనలు",
    "sec-guide-desc": "దక్షిణ భారతదేశ ఆలయాలలో పాటించవలసిన సాంప్రదాయ దుస్తుల నియమావళి మరియు సమయాల వివరాలు.",
    "tab-hdr-dress": "దుస్తుల నియమావళి",
    "tab-hdr-timings": "ఆలయ సమయాలు",
    "tab-hdr-darshan": "ఆన్‌లైన్ టిక్కెట్ల బుకింగ్",
    "dress-title": "సాంప్రదాయ దుస్తుల నియమాలు",
    "dress-desc": "దక్షిణ భారతదేశ ఆలయాలలో సాంప్రదాయ పవిత్రత అత్యంత ముఖ్యం. నిబంధనలను పాటించడం తప్పనిసరి.",
    "dress-l1": "పురుషులు: ధోవతి (పంచె) లేదా పైజామా మరియు పై కండువా. జీన్స్, ప్యాంట్లు మరియు లుంగీలు గర్భాలయ ప్రవేశం వద్ద అనుమతించబడవు. కేరళ ఆలయాలలో పురుషులు షర్టులు తీసివేయాలి.",
    "dress-l2": "స్త్రీలు: చీర లేదా దుపట్టాతో కూడిన చుడీదార్. జీన్స్ ప్యాంట్లు, బిగుతుగా ఉండే దుస్తులు అనుమతించబడవు.",
    "dress-l3": "ఎలక్ట్రానిక్ వస్తువులు: మొబైల్ ఫోన్లు, కెమెరాలు, స్మార్ట్ వాచీలు ఆలయం లోపల అనుమతించబడవు.",
    "proto-card-title": "చేయవలసినవి & చేయకూడనివి",
    "proto-do-1": "లేత రంగు కాటన్ దుస్తులను ధరించండి.",
    "proto-do-2": "ఆలయంలోకి వెళ్లే ముందు చేతులు, కాళ్లు కడుక్కోండి.",
    "proto-dont-1": "ఆలయం లోపల ఫోటోలు లేదా వీడియోలు తీయకూడదు.",
    "proto-dont-2": "తోలు వస్తువులు (బెల్ట్, పర్స్), ఫోన్లు ఆలయంలోకి తీసుకువెళ్ళకండి.",
    "time-title": "దేవాలయాల దినసరి సమయ పట్టిక",
    "time-desc": "ఆలయాలు సూర్యోదయ మరియు జ్యోతిష్య సమయాల ప్రకారం నడుస్తాయి. మధ్యాహ్నం వేళలలో ఆలయాలు మూసివేయబడతాయి.",
    "time-l1": "ఉదయం సమయం: సాధారణంగా ఉదయం 5:00 నుండి మధ్యాహ్నం 12:00 వరకు. ఉదయం 5:30 కి జరిగే విశ్వరూప దర్శనం అత్యంత పవిత్రమైనది.",
    "time-l2": "మధ్యాహ్న విరామం: మధ్యాహ్నం 12:00 నుండి సాయంత్రం 4:00 వరకు ఆలయాలు మూసివేయబడతాయి.",
    "time-l3": "సాయంత్రం సమయం: సాయంత్రం 4:00 నుండి రాత్రి 8:30 వరకు దర్శనాలు ఉంటాయి.",
    "time-pro-tip": "ముఖ్య సూచన:",
    "time-tip-text": "సాయంత్రం ఆలయం తెరిచే సమయానికి ముందే యాత్రికులు హోటల్లో విశ్రాంతి తీసుకునేలా మా ప్రయాణాలను ప్లాన్ చేస్తాము.",
    "th-pooja": "పూజ పేరు",
    "th-time": "సమయం",
    "th-signif": "విశిష్టత",
    "td-p1": "సుప్రభాతం",
    "td-s1": "మేల్కొలుపు సేవ",
    "td-p2": "ఉషఃకాల పూజ",
    "td-s2": "ఉదయకాల పూజలు",
    "td-p3": "మధ్యాహ్న పూజ",
    "td-s3": "మధ్యాహ్న నైవేద్యం",
    "td-p4": "సాయరక్ష పూజ",
    "td-s4": "సాయంకాల హారతి",
    "td-p5": "అర్థజామ పూజ",
    "td-s5": "రాత్రి ఆలయ ద్వార బంధనం",
    "ticket-title": "ఆన్‌లైన్ దర్శన టిక్కెట్ల బుకింగ్",
    "ticket-desc": "క్యూలలో గంటల తరబడి నిలబడే శ్రమ లేకుండా ఉండటానికి ముందే ఆన్‌లైన్ టిక్కెట్లు బుక్ చేసుకోవడం మంచిది.",
    "ticket-l1": "తిరుపతి బాలాజీ: రూ.300 ప్రత్యేక దర్శనం టిక్కెట్లు 3 నెలల ముందే టీటీడీ పోర్టల్‌లో విడుదలవుతాయి. ఆధార్ కార్డ్ తప్పనిసరి.",
    "ticket-l2": "శ్రీశైలం, శబరిమల, గురువాయూర్: వీఐపీ దర్శనం మరియు సేవల కొరకు అధికారిక ఆన్‌లైన్ వెబ్‌సైట్లలో బుక్ చేసుకోవచ్చు.",
    "ticket-l3": "మా సహాయం: మీరు మాతో యాత్ర బుక్ చేసుకున్నప్పుడు, ఆలయ అధికారిక వెబ్‌సైట్లలో దర్శన టిక్కెట్లను మా టీమ్ బుక్ చేసి మీకు అందిస్తుంది.",
    "portal-ttd": "తిరుపతి దేవస్థానం పోర్టల్",
    "portal-srisailam": "శ్రీశైలం దేవస్థానం వెబ్‌సైట్",
    "portal-guruvayur": "గురువాయూర్ దేవస్వమ్",
    "portal-sabarimala": "శబరిమల వర్చువల్ క్యూ",
    "portal-booked": "బుక్ చేయబడినది",
    "sec-test-sub": "భక్తుల అనుభవాలు",
    "sec-test-title": "యాత్రికులు ఏమంటున్నారంటే",
    "test-q1": "\"మా వృద్ధులైన తల్లిదండ్రులను కుంభకోణం నవగ్రహ యాత్రకు పంపాము. వారి భద్రత మరియు భోజనం గురించి చాలా భయపడ్డాము. కానీ నగలత్ యాత్ర నిజంగా ఒక వరం! డ్రైవర్ కొడుకులా చూసుకున్నాడు. హోటళ్లు పరిశుభ్రంగా మరియు ఆలయ సమీపంలోనే ఉన్నాయి.\"",
    "test-auth1": "బెంగళూరు (తల్లిదండ్రుల కుంభకోణం యాత్ర)",
    "test-q2": "\"శివ పంచభూత క్షేత్రాల యాత్ర ఎటువంటి హడావిడి లేకుండా చాలా ప్రశాంతంగా జరిగింది. కీళ్ల నొప్పులు ఉన్న నాకు అనువుగా నెమ్మదిగా యాత్ర సాగింది. వీఐపీ దర్శన టిక్కెట్లు ముందే ఏర్పాటు చేశారు. డ్రైవర్ చాలా ఓపికగా ఆలయ నియమాలను వివరించారు.\"",
    "test-auth2": "చెన్నై (రిటైర్డ్ బ్యాంక్ మేనేజర్)",
    "test-q3": "\"కుటుంబాలతో ప్రయాణించడానికి ఉత్తమమైన సంస్థ. కేరళ ఆలయాల యాత్ర చేసాము. కారు చాలా శుభ్రంగా ఉంది. మాకు ఉల్లిపాయ, వెల్లుల్లి లేని పరిశుభ్రమైన శాకాహార భోజనం ఏర్పాటు చేసారు.\"",
    "test-auth3": "ముంబై (కుటుంబంతో ప్రయాణించిన వారు)",
    "sec-faq-sub": "ప్రశ్నలు ఉన్నాయా?",
    "sec-faq-title": "తరచుగా అడిగే ప్రశ్నలు",
    "faq-q1": "యాత్రా మార్గాలను ఎలా మార్చుకోవచ్చు? ఇతర దేవాలయాలను సందర్శించవచ్చా?",
    "faq-a1": "అవును, ఖచ్చితంగా. మేము పూర్తిగా అనుకూలీకరించిన యాత్రలను అందిస్తాము. వెబ్‌సైట్ ఫారమ్‌ను సమర్పించిన తర్వాత, మా నిపుణులు వాట్సాప్ ద్వారా మీతో మాట్లాడి మీకు నచ్చిన దేవాలయాలను కలిపి యాత్రా ప్రణాళికను తయారు చేస్తారు.",
    "faq-q2": "శారీరక ఇబ్బందులు ఉన్న వృద్ధులకు ఎలాంటి సహాయం అందిస్తారు?",
    "faq-a2": "వృద్ధుల సంరక్షణ మా మొదటి ప్రాధాన్యత. కింది అంతస్తులలో లేదా లిఫ్ట్ సదుపాయం ఉన్న గదులను ఇస్తాము. పెద్ద దేవాలయాలలో వీల్‌చైర్ అటెండెంట్లను ఏర్పాటు చేస్తాము.",
    "faq-q3": "దేవాలయాల వీఐపీ దర్శన టిక్కెట్లను మీరే బుక్ చేస్తారా?",
    "faq-a3": "అవును. తిరుపతి ప్రత్యేక దర్శనం, శ్రీశైలం వంటి క్షేత్రాల టిక్కెట్లను మీ ఐడీ కార్డుల సహాయంతో మా టీమ్ దేవస్థాన వెబ్‌సైట్లలో బుక్ చేసి ఇస్తుంది.",
    "faq-q4": "యాత్రలో భోజనం సదుపాయాలు ఎలా ఉంటాయి?",
    "faq-a4": "మా ప్రయాణీకుల కోసం అత్యుత్తమ శుద్ధ శాకాహార హోటళ్లలోనే భోజనం ఏర్పాటు చేస్తాము. ఉల్లిపాయ/వెల్లుల్లి లేని జైన్ భోజనం లేదా షుగర్ పేషెంట్ల కొరకు ప్రత్యేక ఆహారం అందిస్తాము.",
    "faq-q5": "వాట్సాప్ ద్వారా ప్లానింగ్ ప్రక్రియ ఎలా సాగుతుంది?",
    "faq-a5": "మీరు ప్లానర్ ఫారమ్ పూర్తి చేసి 'వాట్సాప్‌లో మాట్లాడండి' అని క్లిక్ చేయగానే, మీ ఎంపికలతో ఒక మెసేజ్ తయారవుతుంది. అది మాకు పంపిన తర్వాత మా యాత్రా నిపుణులు మీతో మాట్లాడి వివరాలను ఖరారు చేస్తారు.",
    "footer-desc": "దక్షిణ భారతదేశ పవిత్ర దేవాలయాలకు నెమ్మదిగా, ప్రశాంతంగా సాగే ఆధ్యాత్మిక యాత్రలను ఏర్పాటు చేస్తాము. సాంప్రదాయం మరియు భక్తుల సౌకర్యమే మా ప్రథమ కర్తవ్యం.",
    "foot-hdr-circuits": "పవిత్ర యాత్రలు",
    "foot-hdr-resources": "ఆధ్యాత్మిక వనరులు",
    "foot-hdr-contact": "సంప్రదించండి",
    "foot-contact-loc": "మైలాపూర్ ఆలయ వీధి, చెన్నై, తమిళనాడు - 600004",
    "footer-copyright": "© 2026 నగలత్ డ్రీమ్ వెకేషన్స్. అన్ని హక్కులూ ప్రత్యేకించబడినవి. vihartours.org స్ఫూర్తితో సృష్టించబడింది.",
    "foot-privacy": "గోప్యతా విధానం",
    "foot-terms": "నిబంధనలు & నిబంధనలు"
  },
  kn: { // Kannada (shortened default structure synced via main logic mapping)
    "doc-title": "ನಗಲತ್ ಯಾತ್ರಾ | ಪ್ರೀಮಿಯಂ ದಕ್ಷಿಣ ಭಾರತದ ದೇವಸ್ಥಾನಗಳ ಪ್ರವಾಸ ಯೋಜನೆ",
    "nav-circuits": "ಪವಿತ್ರ ಯಾತ್ರೆಗಳು",
    "nav-planner": "ಯಾತ್ರಾ ಪ್ಲಾನರ್",
    "nav-senior-care": "ಹಿರಿಯ ನಾಗರಿಕರ ಕಾಳಜಿ",
    "nav-temple-guide": "ಮಾರ್ಗದರ್ಶಿ",
    "nav-faqs": "ಪ್ರಶ್ನೆಗಳು",
    "nav-plan-now": "ಪ್ಲಾನ್ ಮಾಡಿ",
    "hero-badge": "ದೈವಿಕ ಯಾತ್ರಾ ಸೇವೆಗಳು",
    "hero-title": "ದಕ್ಷಿಣ ಭಾರತದ ಪವಿತ್ರ ದೇವಸ್ಥಾನಗಳ ದೈವಿಕ ಯಾತ್ರೆ",
    "hero-subtitle": "ದಕ್ಷಿಣ ಭಾರತದ ಪವಿತ್ರ ಕ್ಷೇತ್ರಗಳಿಗೆ ನಿಮ್ಮಿಷ್ಟದಂತೆ ರೂಪಿಸಿದ ಯಾತ್ರೆಗಳು. ಹಿರಿಯ ನಾಗರಿಕರಿಗಾಗಿ ವಿಶೇಷ ಕಾಳಜಿ ಮತ್ತು ಸವಲತ್ತುಗಳು.",
    "hero-btn-journey": "ನಿಮ್ಮ ಪವಿತ್ರ ಯಾತ್ರೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ",
    "hero-btn-circuits": "ಯಾತ್ರಾ ಮಾರ್ಗಗಳನ್ನು ನೋಡಿ",
    "hero-feat-routes": "ಯೋಜಿತ ಮಾರ್ಗಗಳು",
    "hero-feat-senior": "ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಆದ್ಯತೆ",
    "hero-feat-whatsapp": "ವಾಟ್ಸಾಪ್ ಯೋಜನೆ",
    "stats-yatras": "ಯಾತ್ರೆಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ",
    "stats-temples": "ಮಾರ್ಗದರ್ಶಕ ದೇವಸ್ಥಾನಗಳು",
    "stats-seniors": "ಸಂತೃಪ್ತ ಹಿರಿಯ ನಾಗರಿಕರು",
    "stats-itineraries": "ಕಸ್ಟಮೈಸ್ಡ್ ಯಾತ್ರೆಗಳು",
    "sec-planner-sub": "ಕಸ್ಟಮ್ ಯಾತ್ರಾ ಪ್ಲಾನರ್",
    "sec-planner-title": "ನಿಮ್ಮ ಪವಿತ್ರ ಯಾತ್ರೆಯನ್ನು ಯೋಜಿಸಿ",
    "sec-planner-desc": "ನಿಮ್ಮ ಕಸ್ಟಮೈಸ್ಡ್ ದೇವಸ್ಥಾನ ಯಾತ್ರೆಯನ್ನು ರಚಿಸಿ. ನಿಮ್ಮ ಆಯ್ಕೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ, ನಾವು ನಿಮಗಾಗಿ ಯಾತ್ರಾ ಪ್ರಣಾಳಿಕೆಯನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ.",
    "step-label-1": "ಉದ್ದೇಶ",
    "step-label-2": "ಮಾರ್ಗಗಳು & ದಿನಾಂಕಗಳು",
    "step-label-3": "ಸೌಕರ್ಯ & ಕಾಳಜಿ",
    "step-label-4": "ಪೂಜೆಗಳ ಆಯ್ಕೆ",
    "step-label-5": "ಮುಗಿಸಿ",
    "step1-title": "ನಿಮ್ಮ ಯಾತ್ರೆಯ ಪ್ರಮುಖ ಉದ್ದೇಶವೇನು?",
    "step1-desc": "ನಿಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಯಾತ್ರೆಗೆ ಸೂಕ್ತವಾದ ಉದ್ದೇಶವನ್ನು ಆರಿಸಿ.",
    "purpose-gen-title": "ಸಾಮಾನ್ಯ ತೀರ್ಥಯಾತ್ರೆ",
    "purpose-gen-desc": "ಆಶೀರ್ವಾದ ಪಡೆಯಿರಿ, ಐತಿಹಾಸಿಕ ದೇವಸ್ಥಾನಗಳನ್ನು ಸಂದರ್ಶಿಸಿ ಮತ್ತು ಪ್ರಶಾಂತ ದರ್ಶನ ಪಡೆಯಿರಿ.",
    "purpose-rem-title": "ಪರಿಹಾರ ಪೂಜೆ & ತರ್ಪಣ",
    "purpose-rem-desc": "ಗ್ರಹ ದೋಷ ನಿವಾರಣೆ ಪೂಜೆಗಳು, ಹೋಮಗಳು ಮತ್ತು ರಾಮೇಶ್ವರದಲ್ಲಿ ಪಿತೃ ತರ್ಪಣ.",
    "purpose-shiva-title": "ಶಿವ ಪಂಚಭೂತ ಸ್ಥಳಗಳು",
    "purpose-shiva-desc": "ಮಣ್ಣು, ನೀರು, ಅಗ್ನಿ, ವಾಯು ಮತ್ತು ಆಕಾಶವನ್ನು ಪ್ರತಿನಿಧಿಸುವ ಐದು ಶಿವಸ್ಥಳಗಳ ಸಂದರ್ಶನ.",
    "purpose-murugan-title": "ಅರುಪಡೈ ವೀಡು ಯಾತ್ರೆ",
    "purpose-murugan-desc": "ತಮಿಳುನಾಡಿನ ಮುರುಗನ್ ಸ್ವಾಮಿಯ ಆರು ಪವಿತ್ರ ಸ್ಥಳಗಳ ಯಾತ್ರೆ.",
    "btn-next": "ಮುಂದಿನ ಹಂತ",
    "btn-back": "ಹಿಂದಕ್ಕೆ",
    "step2-title": "ನಿಮ್ಮ ಯಾತ್ರೆ ಎಲ್ಲಿಂದ ಪ್ರಾರಂಭ ಮತ್ತು ಎಷ್ಟು ದಿನಗಳು?",
    "step2-desc": "ಪ್ರಾರಂಭದ ನಗರ ಮತ್ತು ಯಾತ್ರೆಯ ದಿನಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.",
    "lbl-start-city": "ಪ್ರಾರಂಭದ ನಗರ",
    "lbl-duration": "ಯಾತ್ರೆಯ ಅವಧಿ",
    "opt-dur-short": "3 ರಿಂದ 5 ದಿನಗಳು (ಚಿನ್ನ ಮಾರ್ಗ)",
    "opt-dur-std": "5 ರಿಂದ 7 ದಿನಗಳು (ಸಾಮಾನ್ಯ ದರ್ಜೆ)",
    "opt-dur-comp": "7 ರಿಂದ 10 ದಿನಗಳು (ಸಮಗ್ರ ಪ್ರವಾಸ)",
    "opt-dur-long": "10 ದಿನಗಳಿಗಿಂತ ಹೆಚ್ಚು (ಸಂಪೂರ್ಣ ದಕ್ಷಿಣ ಭಾರತ ಯಾತ್ರೆ)",
    "lbl-date": "ಪ್ರಯಾಣದ ದಿನಾಂಕ",
    "lbl-target-states": "ಭೇಟಿ ನೀಡುವ ರಾಜ್ಯಗಳು",
    "state-tn": "ತಮಿಳುನಾಡು",
    "state-kl": "ಕೇರಳ",
    "state-ka": "ಕರ್ನಾಟಕ",
    "state-ap": "ಆಂಧ್ರ/ತೆಲಂಗಾಣ",
    "step3-title": "ಯಾತ್ರಿಕರು & ಸೌಕರ್ಯಗಳ ಆಯ್ಕೆ",
    "step3-desc": "ಯಾತ್ರಿಕರ ಸಂಖ್ಯೆ ಮತ್ತು ಹೋಟೆಲ್ ದರ್ಜೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.",
    "lbl-pilgrim-count": "ಯಾತ್ರಿಕರ ಸಂಖ್ಯೆ",
    "lbl-travel-standard": "ಪ್ರಯಾಣ ಸೌಕರ್ಯಗಳು",
    "tier-std-title": "ಸಾಮಾನ್ಯ ದರ್ಜೆ",
    "tier-std-desc": "3-ಸ್ಟಾರ್ ಹೋಟೆಲ್ಸ್, ಎಸಿ ಸೆಡಾನ್ ಕಾರ್",
    "tier-prem-title": "ಪ್ರೀಮಿಯಂ ದರ್ಜೆ",
    "tier-prem-desc": "4-ಸ್ಟಾರ್ ಹೋಟೆಲ್ಸ್, ಇನ್ನೋವಾ ಕಾರ್",
    "tier-lux-title": "ಲಕ್ಸುರಿ / ವಿ.ಐ.ಪಿ",
    "tier-lux-desc": "5-ಸ್ಟಾರ್ ಹೋಟೆಲ್ಸ್, ವಿ.ಐ.ಪಿ ದರ್ಶನ, ಎಸ್‌ಯೂವಿ ಕಾರ್",
    "senior-check-title": "ಹಿರಿಯ ನಾಗರಿಕರು ನಿಮ್ಮೊಂದಿಗೆ ಪ್ರಯಾಣಿಸುತ್ತಿದ್ದಾರೆಯೇ?",
    "senior-check-desc": "ಹಿರಿಯ ನಾಗರಿಕರಿಗಾಗಿ ವಿಶೇಷ ಸೇವೆಗಳು, ನಿಧಾನ ಪ್ರಯಾಣ ಮತ್ತು ನೆಲಮಹಡಿಯ ಕೋಣೆಗಳಿಗಾಗಿ ಇದನ್ನು ಆನ್ ಮಾಡಿ.",
    "senior-sub-options-title": "ಬೇಕಾದ ಹಿರಿಯ ನಾಗರಿಕರ ಸವಲತ್ತುಗಳು:",
    "senior-opt-rooms": "ನೆಲಮಹಡಿಯ ಕೊಠಡಿಗಳು / ಲಿಫ್ಟ್ ವ್ಯವಸ್ಥೆ",
    "senior-opt-wheelchair": "ದೇವಸ್ಥಾನ ಪ್ರವೇಶದಲ್ಲಿ ವೀಲ್‌ಚೈರ್ ಸೌಲಭ್ಯ",
    "senior-opt-breaks": "ನಿಧಾನವಾದ ಪ್ರಯಾಣ (ಹೆಚ್ಚಿನ ವಿಶ್ರಾಂತಿ ಸಮಯದೊಂದಿಗೆ)",
    "senior-opt-helper": "ದೇವಸ್ಥಾನ ಪ್ರವೇಶದವರೆಗೆ ಡ್ರೈವರ್/ಸಹಾಯಕರ ಬೆಂಬಲ",
    "step4-title": "ವಿಶೇಷ ಪೂಜೆಗಳು & ಸೇವೆಗಳು",
    "step4-desc": "ಯಾತ್ರೆಯ ಸಮಯದಲ್ಲಿ ವಿಶೇಷ ಪೂಜೆಗಳು ಅಥವಾ ವಿ.ಐ.ಪಿ ದರ್ಶನ ಟಿಕೆಟ್ ಬುಕ್ ಮಾಡಬೇಕೇ?",
    "lbl-pooja-needs": "ಬೇಕಾದ ಪೂಜಾ ಸೌಲಭ್ಯಗಳು:",
    "pooja-vip-title": "ವಿ.ಐ.ಪಿ ಶೀಘ್ರ ದರ್ಶನ",
    "pooja-vip-desc": "ಆನ್‌ಲೈನ್ ಬುಕಿಂಗ್ ಸೌಲಭ್ಯವಿರುವ ದೇವಸ್ಥಾನಗಳಲ್ಲಿ ಕ್ಯೂ ನಿಲ್ಲುವುದನ್ನು ತಪ್ಪಿಸುವುದು.",
    "pooja-arch-title": "ಅರ್ಚನೆ / ಅಭಿಷೇಕ",
    "pooja-arch-desc": "ಕುಟುಂಬದ ಸದಸ್ಯರ ಹೆಸರಿನಲ್ಲಿ ಅಭಿಷೇಕ ಅಥವಾ ಅರ್ಚನೆ ಸಮಯ ಬುಕ್ ಮಾಡುವುದು.",
    "pooja-homa-title": "ಪರಿಹಾರ ಹೋಮಗಳು",
    "pooja-homa-desc": "ನವಗ್ರಹ ದೋಷ ನಿವಾರಣೆ ಪೂಜೆಗಳು ಮತ್ತು ಹೋಮಗಳು.",
    "pooja-ancestral-title": "ಪಿತೃ ತರ್ಪಣ",
    "pooja-ancestral-desc": "ಪುಣ್ಯ ನದಿಗಳ ತೀರದಲ್ಲಿ ಪಿತೃ ದೇವತೆಗಳಿಗೆ ಪಿಂಡ ಪ್ರದಾನ ಮತ್ತು ತರ್ಪಣ.",
    "lbl-custom-requests": "ಇತರ ದೇವಸ್ಥಾನಗಳ ಅವಶ್ಯಕತೆಗಳು ಅಥವಾ ಗಿರಣಿಗಳು (ಐಚ್ಛಿಕ)",
    "placeholder-custom-notes": "ಪಟ್ಟಿಯಲ್ಲಿ ಇಲ್ಲದಿರುವ ದೇವಸ್ಥಾನಗಳನ್ನು ಸಂದರ್ಶಿಸಲು ಅಥವಾ ಶುದ್ಧ ಶಾಕಾಹಾರಿ ಊಟದ ವ್ಯವಸ್ಥೆಗಾಗಿ ಇಲ್ಲಿ ಬರೆಯಿರಿ...",
    "btn-review-itinerary": "ಯಾತ್ರೆಯ ವಿವರ ನೋಡಿ",
    "step5-title": "ನಿಮ್ಮ ಕಸ್ಟಮ್ ಯಾತ್ರೆಯ ಸಾರಾಂಶ",
    "step5-desc": "ನಿಮ್ಮ ಆಯ್ಕೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ಯಾತ್ರೆಯ ವಿವರಗಳಿಗಾಗಿ 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಚರ್ಚಿಸಿ' ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ.",
    "sum-lbl-purpose": "ಯಾತ್ರೆಯ ಉದ್ದೇಶ",
    "sum-lbl-start": "ಪ್ರಾರಂಭದ ನಗರ",
    "sum-lbl-duration": "ಯಾತ್ರೆಯ ಅವಧಿ",
    "sum-lbl-date": "ಪ್ರಯಾಣದ ದಿನಾಂಕ",
    "sum-lbl-states": "ಭೇಟಿ ನೀಡುವ ರಾಜ್ಯಗಳು",
    "sum-lbl-pilgrims": "ಪ್ರಯಾಣಿಕರ ಸಂಖ್ಯೆ",
    "sum-lbl-tier": "ಪ್ರಯಾಣ ಸೌಕರ್ಯಗಳು",
    "sum-lbl-seniors": "ಹಿರಿಯ ನಾಗರಿಕರ ಸಹಾಯ",
    "sum-lbl-poojas": "ಕೋರಿದ ಪೂಜೆಗಳು:",
    "sum-lbl-notes": "ವಿಶೇಷ ಗಿರಣಿಗಳು:",
    "btn-submit-wa": "ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಚರ್ಚಿಸಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ",
    "or-submit-email": "ಅಥವಾ ಇಮೇಲ್ ಮೂಲಕ ಸಲ್ಲಿಸಿ",
    "placeholder-name": "ನಿಮ್ಮ ಹೆಸರು",
    "placeholder-phone": "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    "btn-submit-email": "ವಿಚಾರಣಾ ವಿನಂತಿ ಕಳುಹಿಸಿ",
    "sec-circuits-sub": "ಪವಿತ್ರ ಸ್ಥಳಗಳು",
    "sec-circuits-title": "ಪವಿತ್ರ ಯಾತ್ರಾ ಮಾರ್ಗಗಳು",
    "sec-circuits-desc": "ಆಧ್ಯಾತ್ಮಿಕ ಅನುಭವ ಮತ್ತು ಹಿರಿಯರ ಅನುಕೂಲಕ್ಕೆ ತಕ್ಕಂತೆ ಈ ಯಾತ್ರಾ ಮಾರ್ಗಗಳನ್ನು ರೂಪಿಸಲಾಗಿದೆ.",
    "filter-all": "ಎಲ್ಲಾ ಪ್ರದೇಶಗಳು",
    "filter-tn": "ತಮಿಳುನಾಡು",
    "filter-kl": "ಕೇರಳ",
    "filter-ka": "ಕರ್ನಾಟಕ",
    "filter-ap": "ಆಂಧ್ರಪ್ರದೇಶ",
    "c1-badge": "ಶಿವ ಕ್ಷೇತ್ರ",
    "c1-name-img": "पंचभूत स्थल",
    "c1-duration": "7 ದಿನಗಳು / 6 ರಾತ್ರಿಗಳು",
    "c1-title": "ಶಿವ ಪಂಚಭೂತ ಸ್ಥಳಗಳು",
    "c1-summary": "ಭೂಮಿ, ನೀರು, ಅಗ್ನಿ, ವಾಯು ಮತ್ತು ಆಕಾಶವನ್ನು ಪ್ರತಿನಿಧಿಸುವ ದಕ್ಷಿಣ ಭಾರತದ ಐದು ಪವಿತ್ರ ಶಿವ ದೇವಸ್ಥಾನಗಳ ಯಾತ್ರೆ.",
    "c1-hl1": "ಚಿದಂಬರಂ ನಟರಾಜ ದೇವಸ್ಥಾನ (ಆಕಾಶ)",
    "c1-hl2": "ತಿರುವಣ್ಣಾಮಲೈ ಅರುಣಾಚಲೇಶ್ವರ ದೇವಸ್ಥಾನ (ಅಗ್ನಿ)",
    "c1-hl3": "ಶ್ರೀಕಾಳಹಸ್ತಿ (ವಾಯು) & ಕಾಂಚಿಪುರಂ (ಭೂಮಿ)",
    "c2-badge": "ಜ್ಯೋತಿಷ್ಯ ಯಾತ್ರೆ",
    "c2-name-img": "ನವಗ್ರಹ ದೇವಸ್ಥಾನಗಳು",
    "c2-duration": "4 ದಿನಗಳು / 3 ರಾತ್ರಿಗಳು",
    "c2-title": "ಕುಂಭಕೋಣಂ ನವಗ್ರಹ ದೇವಸ್ಥಾನಗಳು",
    "c2-summary": "ಕುಂಭಕೋಣಂ ಸುತ್ತಮುತ್ತಲಿನ ಒಂಬತ್ತು ಗ್ರಹಗಳ ದೇವಸ್ಥಾನಗಳನ್ನು ಸಂದರ್ಶಿಸಿ ಗ್ರಹ ದೋಷಗಳನ್ನು ನಿವಾರಿಸುವ ಯಾತ್ರೆ.",
    "c2-hl1": "ಸೂರ್ಯನಾರ್ ಕೋವಿಲ್ (ಸೂರ್ಯ ದೇವಸ್ಥಾನ)",
    "c2-hl2": "ತಿಂಗಳೂರು (ಚಂದ್ರ) & ವೈತೀಶ್ವರನ್ ಕೋವಿಲ್ (ಮಂಗಳ)",
    "c2-hl3": "ತಿರುನಲ್ಲಾರ್ ದರ್ಭಾರಣ್ಯೇಶ್ವರ ದೇವಸ್ಥಾನ (ಶನಿ ದೇವಸ್ಥಾನ)",
    "c3-badge": "ಸುಬ್ರಹ್ಮಣ್ಯ ಭಕ್ತಿ",
    "c3-name-img": "ಅರುಪಡೈ ವೀಡು",
    "c3-duration": "6 ದಿನಗಳು / 5 ರಾತ್ರಿಗಳು",
    "c3-title": "ಆರುಪಡೆ ವೀಡು ಮುರುಗನ್ ಯಾತ್ರೆ",
    "c3-summary": "ಮುರುಗನ್ ಸ್ವಾಮಿಯ ಆರು ಪವಿತ್ರ ಶಕ್ತಿ ಕೇಂದ್ರಗಳ ದರ್ಶನ ಪಡೆಯುವ ದೈವಿಕ ಯಾತ್ರೆ.",
    "c3-hl1": "ತಿರುಪರಕುಂಡ್ರಂ & ಅಳಗರ್ ಕೋವಿಲ್",
    "c3-hl2": "ತಿರುಚೆಂದೂರು ಸುಬ್ರಹ್ಮಣ್ಯ ಸ್ವಾಮಿ ಕರಾವಳಿ ದೇವಸ್ಥಾನ",
    "c3-hl3": "ಪಳನಿ, ಸ್ವಾಮಿಮಲೈ & ಪಳಮುದಿರ್ಚೋಲೈ",
    "c4-badge": "ಸಂಪ್ರದಾಯ & ಶಾಂತಿ",
    "c4-name-img": "ಕೇರಳ ದೇವಸ್ಥಾನಗಳು",
    "c4-duration": "5 ದಿನಗಳು / 4 ರಾತ್ರಿಗಳು",
    "c4-title": "ಕೇರಳ ದಿವ್ಯ ತೀರ್ಥಯಾತ್ರೆ",
    "c4-summary": "ಕೇರಳದ ಸಾಂಪ್ರದಾಯಿಕ ದೇವಸ್ಥಾನಗಳ ವಾಸ್ತುಶಿಲ್ಪ, ಸ್ವಚ್ಛತೆ ಮತ್ತು ಹೌಸ್‌ಬೋಟ್ ವಿಶ್ರಾಂತಿ ಅನುಭವಿಸಿ.",
    "c4-hl1": "ಶ್ರೀ ಪದ್ಮನಾಭಸ್ವಾಮಿ ದೇವಸ್ಥಾನ (ತಿರುವನಂತಪುರಂ)",
    "c4-hl2": "ಗುರುವಾಹೂರು ಶ್ರೀ ಕೃಷ್ಣ ದೇವಸ್ಥಾನ",
    "c4-hl3": "ಚೋಟ್ಟಾನಿಕ್ಕರ ಭಗವತಿ ಅಮ್ಮನವರ ದೇವಸ್ಥಾನ",
    "c5-badge": "ಕರಾವಳಿ & ಪಶ್ಚಿಮ ಘಟ್ಟಗಳು",
    "c5-name-img": "ಕರ್ನಾಟಕ ಯಾತ್ರೆ",
    "c5-duration": "6 ದಿನಗಳು / 5 ರಾತ್ರಿಗಳು",
    "c5-title": "ಕರಾವಳಿ ಕರ್ನಾಟಕ & ಮಲೆನಾಡು ದೇವಸ್ಥಾನಗಳು",
    "c5-summary": "ಪಶ್ಚಿಮ ಘಟ್ಟಗಳು ಮತ್ತು ಸುಂದರ ಕರಾವಳಿ ತೀರದ ಐತಿಹಾಸಿಕ ಪವಿತ್ರ ದೇವಸ್ಥಾನಗಳ ದರ್ಶನ.",
    "c5-hl1": "ಕೊಲ್ಲೂರು ಮೂಕಾಂಬಿಕಾ ದೇವಸ್ಥಾನ",
    "c5-hl2": "ಧರ್ಮಸ್ಥಳ ಮಂಜುನಾಥ ಸ್ವಾಮಿ & ಕುಕ್ಕೆ ಸುಬ್ರಹ್ಮಣ್ಯ ದೇವಸ್ಥಾನ",
    "c5-hl3": "ಮುರುಡೇಶ್ವರ ಬೃಹತ್ ಶಿವನ ಮೂರ್ತಿ & ಉಡುಪಿ",
    "c6-badge": "ವಿ.ಐ.พี ದರ್ಶನ",
    "c6-name-img": "ಆಂಧ್ರ ದೇವಸ್ಥಾನಗಳು",
    "c6-duration": "5 ದಿನಗಳು / 4 ರಾತ್ರಿಗಳು",
    "c6-title": "ತಿರುಪತಿ ಬాలాಜಿ & ಶ್ರೀಶೈಲಂ",
    "c6-summary": "ತಿರುಮಲ ವೆಂಕಟೇಶ್ವರ ಸ್ವಾಮಿ ವಿ.ಐ.ಪಿ ಶೀಘ್ರ ದರ್ಶನ ಮತ್ತು ಜ್ಯೋತಿರ್ಲಿಂಗ ಶ್ರೀಶೈಲ ಮಲ್ಲಿಕಾರ್ಜುನ ಸ್ವಾಮಿ ದರ್ಶನ.",
    "c6-hl1": "ತಿರುಮಲ ತಿರುಪತಿ ಬಾಲಾಜಿ ದರ್ಶನ ಟಿಕೆಟ್ ನೆರವು",
    "c6-hl2": "ಶ್ರೀಕಾಳಹಸ್ತಿ ರಾಹು ಕೇತು ದೋಷ ನಿವಾರಣೆ ಪೂಜೆ",
    "c6-hl3": "ಶ್ರೀಶೈಲ ಮಲ್ಲಿಕಾರ್ಜುನ ಸ್ವಾಮಿ ಜ್ಯೋತಿರ್ಲಿಂಗ",
    "filter-north": "ಉತ್ತರ ಭಾರತ ಮತ್ತು ರಾಷ್ಟ್ರೀಯ",
    "c8-badge": "ಹಿಮಾಲಯದ ಪವಿತ್ರ ಯಾತ್ರೆ",
    "c8-name-img": "ಅಮರನಾಥ ಯಾತ್ರೆ",
    "c8-duration": "7 ದಿನಗಳು / 6 ರಾತ್ರಿಗಳು",
    "c8-title": "ಅಮರನಾಥ ಯಾತ್ರೆ ಮತ್ತು ಕಾಶ್ಮೀರ",
    "c8-summary": "ವೈಷ್ಣೋದೇವಿ ದರ್ಶನ ಮತ್ತು ಶ್ರೀನಗರ ಪ್ರವಾಸದೊಂದಿಗೆ ಅಮರನಾಥದ ಹಿಮಲಿಂಗದ ಪವಿತ್ರ ದರ್ಶನ ನೀಡುವ ಹಿಮಾಲಯದ ದಿವ್ಯ ಯಾತ್ರೆ.",
    "c8-hl1": "ವೈಷ್ಣೋದೇವಿ ದೇವಸ್ಥಾನ ದರ್ಶನ",
    "c8-hl2": "ಅಮರನಾಥ ಗುಹೆ ವಿ.ಐ.ಪಿ ಹೆಲಿಕಾಪ್ಟರ್ ದರ್ಶನ",
    "c8-hl3": "ಹೌಸ್‌ಬೋಟ್ ವಾಸ್ತವ್ಯ ಮತ್ತು ಗುಲ್ಮಾರ್ಗ್ ಪ್ರವಾಸ",
    "c9-badge": "ಆಧ್ಯಾತ್ಮಿಕ ಪರಂಪರೆ",
    "c9-name-img": "ಕಾಶಿ ಮತ್ತು ಅಯೋಧ್ಯೆ",
    "c9-duration": "5 ದಿನಗಳು / 4 ರಾತ್ರಿಗಳು",
    "c9-title": "ಅಯೋಧ್ಯೆ, ಕಾಶಿ ಮತ್ತು ಗಯಾ ಯಾತ್ರೆ",
    "c9-summary": "ಅಯೋಧ್ಯೆಯ ರಾಮ ಜನ್ಮಭೂಮಿ, ಕಾಶಿಯ ಗಂಗา ಆರತಿ ಮತ್ತು ಗಯಾದಲ್ಲಿ ಪಿತೃ ತರ್ಪಣ ಕಾರ್ಯಗಳನ್ನು ಒಳಗೊಂಡ ಪವಿತ್ರ ಯಾತ್ರೆ.",
    "c9-hl1": "ಕಾಶಿ ವಿಶ್ವನಾಥ ಮತ್ತು ಗಂಗಾ ಆರತಿ",
    "c9-hl2": "ಅಯೋಧ್ಯೆ ಶ್ರೀ ರಾಮ ಮಂದಿರ ದರ್ಶನ",
    "c9-hl3": "ಗಯಾ ವಿಷ್ಣುಪಾದ ಪಿತೃ ಕಾರ್ಯಗಳು",
    "c10-badge": "ವಿಮಾನ ಪ್ಯಾಕೇಜ್",
    "c10-name-img": "ಶಿರಡಿ ವಿಮಾನ ಯಾತ್ರೆ",
    "c10-duration": "2 ದಿನಗಳು / 1 ರಾತ್ರಿ",
    "c10-title": "ಶಿರಡಿ ಶೀಘ್ರ ವಿಮಾನ ಯಾತ್ರೆ",
    "c10-summary": "ಚೆನ್ನೈನಿಂದ ಶಿರಡಿಗೆ ವಿಮಾನದ ಮೂಲಕ ಹೋಗಿ ಸಾಯಿ ಬಾಬಾ ಅವರ ದರ್ಶನ ಪಡೆಯುವ ಅತ್ಯಂತ ಸುಲಭ ಮತ್ತು ಆರಾಮದಾಯಕ ಯಾತ್ರೆ.",
    "c10-hl1": "ವಿಮಾನ ಟಿಕೆಟ್‌ಗಳು (ರಾಷ್ಟ್ರೀಯ)",
    "c10-hl2": "ಸಾಯಿ ಬಾಬา ಸಮಾಧಿ ಮಂದಿರ ವಿ.ಐ.ಪಿ ದರ್ಶನ",
    "c10-hl3": "ಸ್ವಚ್ಛ ಹೋಟೆಲ್ ವಾಸ್ತವ್ಯ ಮತ್ತು ಸಾರಿಗೆ",
    "btn-view-itinerary": "ಯಾತ್ರಾ ಪ್ರಣಾಳಿಕೆ",
    "btn-book-circuit": "ಯಾತ್ರೆ ಬುಕಿಂಗ್",
    "sec-senior-sub": "ಆತ್ಮೀಯ ಕಾಳಜಿ",
    "sec-senior-title": "ಹಿರಿಯರಿಗೆ ಆದ್ಯತೆ: ಸುರಕ್ಷಿತ ಯಾತ್ರೆ",
    "sec-senior-desc": "ತೀರ್ಥಯಾತ್ರೆಗಳು ಹಿರಿಯರಿಗೆ ಶಾರೀರಿಕವಾಗಿ ಆಯಾಸ ತರಬಹುದು ಎಂಬುದನ್ನು ಮನಗಂಡು ನಮ್ಮ ಯಾತ್ರೆಗಳನ್ನು ನಿಧಾನ ಹಾಗೂ ಆರಾಮದಾಯಕವಾಗಿ ರೂಪಿಸಲಾಗಿದೆ.",
    "bubble-slow": "ನಿಧಾನ ಪ್ರಯಾಣ",
    "bubble-wheelchair": "ವೀಲ್‌ಚೈರ್ ನೆರವು",
    "bubble-hotel": "ಹತ್ತಿರದ ಹೋಟೆಲ್",
    "bubble-food": "ಶಾಕಾಹಾರ ಊಟ",
    "care-f1-title": "ವಿ.ಐ.ಪಿ ದರ್ಶನ & ವೀಲ್‌ಚೈರ್ ನೆರವು",
    "care-f1-desc": "ಕ್ಯೂ ನಿಲ್ಲುವುದನ್ನು ತಪ್ಪಿಸಲು ದೇವಸ್ಥಾನಗಳಲ್ಲಿ ವೀಲ್‌ಚೈರ್ ಮತ್ತು ಶೀಘ್ರ ವಿ.ಐ.பி ದರ್ಶನ ಟಿಕೆಟ್‌ಗಳನ್ನು ನೀಡುತ್ತೇವೆ.",
    "care-f2-title": "ದೇವಸ್ಥಾನದ ಹತ್ತಿರದ ನೆಲಮಹಡಿಯ ಕೊಠಡಿಗಳು",
    "care-f2-desc": "ನಾವು ಕಾಯ್ದಿರಿಸುವ ಹೋಟೆಲ್‌ಗಳು ಗೋಪುರಗಳಿಗೆ ಅತ್ಯಂತ ಹತ್ತಿರದಲ್ಲಿರುತ್ತವೆ. ಹಿರಿಯರಿಗಾಗಿ ನೆಲಮಹಡಿಯ ಕೋಣೆಗಳನ್ನು ಬುಕ್ ಮಾಡುತ್ತೇವೆ.",
    "care-f3-title": "ಸುಲಭವಾಗಿ ಹತ್ತಬಹುದಾದ ವಾಹನಗಳು",
    "care-f3-desc": "ಹಿರಿಯರು ಸುಲಭವಾಗಿ ಹತ್ತಿ ಇಳಿಯಬಹುದಾದ ಇನ್ನೋವಾ ಕಾರ್ ವ್ಯವಸ್ಥೆ ಮತ್ತು ಪರಿಣಿತ ಚಾಲಕರು.",
    "care-f4-title": "ಶುದ್ಧ ಸಾತ್ವಿಕ ಶಾಕಾಹಾರಿ ಭೋಜನ",
    "care-f4-desc": "ಈರುಳ್ಳಿ, ಬೆಳ್ಳುಳ್ಳಿ ಇಲ್ಲದ ಆಹಾರ ಮತ್ತು ಹಿರಿಯರ ಆರೋಗ್ಯಕ್ಕೆ ಸೂಕ್ತವಾದ ಸಾತ್ವಿಕ ಊಟದ ವ್ಯವಸ್ಥೆ.",
    "sec-guide-sub": "ಆಧ್ಯಾತ್ಮಿಕ ಜ್ಞಾನಕೋಶ",
    "sec-guide-title": "ದೇವಸ್ಥಾನದ ನಿಯಮಗಳು & ಮಾರ್ಗಸೂಚಿ",
    "sec-guide-desc": "ದಕ್ಷಿಣ ಭಾರತದ ದೇವಸ್ಥಾನಗಳಿಗೆ ಭೇಟಿ ನೀಡುವಾಗ ಪಾಲಿಸಬೇಕಾದ ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಪುಗಳ ಶಿಸ್ತು ಮತ್ತು ಸಮಯದ ವಿವರ.",
    "tab-hdr-dress": "ಉಡುಪುಗಳ ನಿಯಮ",
    "tab-hdr-timings": "ದೇವಸ್ಥಾನದ ಸಮಯ",
    "tab-hdr-darshan": "ಆನ್‌ಲೈನ್ ಟಿಕೆಟ್ ಬುಕಿಂಗ್",
    "dress-title": "ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಪಿನ ಶಿಸ್ತು",
    "dress-desc": "ದಕ್ಷಿಣ ಭಾರತದ ದೇವಸ್ಥಾನಗಳಲ್ಲಿ ಸಾಂಪ್ರದಾಯಿಕ ಶಿಸ್ತು ಅತ್ಯಂತ ಪವಿತ್ರ. ಇದನ್ನು ಪಾಲಿಸುವುದು ಕಡ್ಡಾಯವಾಗಿದೆ.",
    "dress-l1": "ಪುರುಷರಿಗೆ: ಧೋತಿ (ಪಂಚೆ) ಅಥವಾ ಪೈಜಾಮ ಮತ್ತು ಮೇಲಿನ ಶಾಲು. ಗರ್ಭಗುಡಿ ಪ್ರವೇಶಿಸುವಾಗ ಜೀನ್ಸ್, ಪ್ಯಾಂಟ್ ಮತ್ತು ಲುಂಗಿಗಳನ್ನು ನಿಷೇಧಿಸಲಾಗಿದೆ. ಕೇರಳದ ದೇವಸ್ಥಾನಗಳಲ್ಲಿ ಪುರುಷರು ಶರ್ಟ್ ಧರಿಸುವಂತಿಲ್ಲ.",
    "dress-l2": "ಮಹಿಳೆಯರಿಗೆ: ಸೀರೆ ಅಥವಾ ದುಪಟ್ಟಾ ಇರುವ ಚೂಡಿದಾರ್. ಜೀನ್ಸ್ ಮತ್ತು ಸ್ಲೀವ್‌ಲೆಸ್ ಉಡುಪುಗಳು ನಿಷೇಧಿತ.",
    "dress-l3": "ವಿದ್ಯುನ್ಮಾನ ಸಾಧನಗಳು: ಮೊಬೈಲ್ ಫೋನ್‌ಗಳು, ಕ್ಯಾಮೆರಾಗಳು ಮತ್ತು ಚರ್ಮದ ಪರ್ಸ್/ಬೆಲ್ಟ್‌ಗಳನ್ನು ದೇವಸ್ಥಾನದ ಒಳಗೆ ಒಯ್ಯುವಂತಿಲ್ಲ.",
    "proto-card-title": "ಮಾಡಬೇಕಾದ್ದು & ಮಾಡಬಾರದ್ದು",
    "proto-do-1": "ತಿಳಿ ಬಣ್ಣದ ಕಾಟನ್ ಉಡುಪುಗಳನ್ನು ಧರಿಸಿ.",
    "proto-do-2": "ದೇವಸ್ಥಾನಕ್ಕೆ ಪ್ರವೇಶಿಸುವ ಮುನ್ನ ಕಾಲುಗಳನ್ನು ತೊಳೆದುಕೊಳ್ಳಿ.",
    "proto-dont-1": "ದೇವಸ್ಥಾನದ ಒಳಗೆ ಫೋಟೋ ತೆಗೆಯುವುದನ್ನು ನಿಷೇಧಿಸಲಾಗಿದೆ.",
    "proto-dont-2": "ಚರ್ಮದ ಬೆಲ್ಟ್, ವಾಲೆಟ್ ಮತ್ತು ಮೊಬೈಲ್ ಒಳಗೆ ಒಯ್ಯಬೇಡಿ.",
    "time-title": "ದೇವಸ್ಥಾನಗಳ ದೈನಂದಿನ ಸಮಯದ ವಿವರ",
    "time-desc": "ದೇವಸ್ಥಾನಗಳು ಸೂರ್ಯೋದಯ ಮತ್ತು ಜ್ಯೋತಿಷ್ಯದ ಸಮಯದ ಪ್ರಕಾರ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ. ಮಧ್ಯಾಹ್ನದ ಸಮಯದಲ್ಲಿ ಮುಚ್ಚಿರುತ್ತವೆ.",
    "time-l1": "ಬೆಳಗಿನ ಸಮಯ: ಸಾಮಾನ್ಯವಾಗಿ ಬೆಳಗ್ಗೆ 5:00 ರಿಂದ ಮಧ್ಯಾಹ್ನ 12:00 ರವರೆಗೆ. ಮುಂಜಾನೆ 5:30 ಕ್ಕೆ ನಡೆಯುವ ವಿಶ್ವರೂಪ ದರ್ಶನವು ಅತ್ಯಂತ ಮಂಗಳಕರ.",
    "time-l2": "ಮಧ್ಯಾಹ್ನದ ವಿರಾಮ: ಮಧ್ಯಾಹ್ನ 12:00 ರಿಂದ ಸಂಜೆ 4:00 ರವರೆಗೆ ದೇವಸ್ಥಾನಗಳು ಮುಚ್ಚಿರುತ್ತವೆ.",
    "time-l3": "ಸಂಜೆಯ ಸಮಯ: ಸಂಜೆ 4:00 ರಿಂದ ರಾತ್ರಿ 8:30 ರವರೆಗೆ ದರ್ಶನಗಳಿರುತ್ತವೆ.",
    "time-pro-tip": "ಮುಖ್ಯ ಸೂಚನೆ:",
    "time-tip-text": "ಸಂಜೆ ದೇವಸ್ಥಾನ ತೆರೆಯುವ ಸಮಯಕ್ಕೆ ಮುಂಚೆಯೇ ಯాత్రిಕರು ಹೋಟೆಲ್‌ನಲ್ಲಿ ವಿಶ್ರಾಂತಿ ಪಡೆಯುವಂತೆ ಪ್ರಯಾಣವನ್ನು ಯೋಜಿಸುತ್ತೇವೆ.",
    "th-pooja": "ಪೂಜೆಯ ಹೆಸರು",
    "th-time": "ಸಮಯ",
    "th-signif": "ವಿಶೇಷತೆ",
    "td-p1": "ಸುಪ್ರಭಾತ",
    "td-s1": "ದೇವಸ್ಥಾನ ಜಾಗೃತಿ ಪೂಜೆ",
    "td-p2": "ಉಷಃಕಾಲ ಪೂಜೆ",
    "td-s2": "ಮುಂಜಾನೆ ಪೂಜೆಗಳು",
    "td-p3": "ಉಚ್ಚಿಕಾಲ ಪೂಜೆ",
    "td-s3": "ಮಧ್ಯಾಹ್ನದ ನೈವೇದ್ಯ",
    "td-p4": "ಸಾಯರಕ್ಷ ಪೂಜೆ",
    "td-s4": "ಸಂಜೆಯ ಮಂಗಳಾರತಿ",
    "td-p5": "ಅರ್ಧಜಾಮ ಪೂಜೆ",
    "td-s5": "ರಾತ್ರಿಯ ಮಹಾ ಪೂಜೆ ಮತ್ತು ಮುಚ್ಚುವಿಕೆ",
    "ticket-title": "ಆನ್‌ಲೈನ್ ಟಿಕೆಟ್ ಬುಕಿಂಗ್ ಮಾರ್ಗಸೂಚಿ",
    "ticket-desc": "ದೇವಸ್ಥಾನಗಳಲ್ಲಿ ಕ್ಯೂ ನಿಲ್ಲುವ ಸಮಯವನ್ನು ತಪ್ಪಿಸಲು ಮುಂಚಿತವಾಗಿ ಟಿಕೆಟ್ ಬುಕ್ ಮಾಡುವುದು ಒಳಿತು.",
    "ticket-l1": "ತಿರುಪತಿ ಬಾಲಾಜಿ: ರೂ. 300 ವಿಶೇಷ ದರ್ಶನ ಟಿಕೆಟ್‌ಗಳನ್ನು 3 ತಿಂಗಳ ಮುಂಚೆಯೇ ಟಿಟಿಡಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಬಿಡುಗಡೆ ಮಾಡಲಾಗುತ್ತದೆ. ಆಧಾರ್ ಕಾರ್ಡ್ ಕಡ್ಡಾಯ.",
    "ticket-l2": "ಶ್ರೀಶೈಲಂ, ಶಬರಿಮಲೆ, ಗುರುವಾಹೂರು: ಅಧಿಕೃತ ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್ ಮೂಲಕ ಶೀಘ್ರ ದರ್ಶನ ಟಿಕೆಟ್ ಕಾಯ್ದಿರಿಸಬಹುದು.",
    "ticket-l3": "ನಮ್ಮ ನೆರವು: ನೀವು ನಮ್ಮೊಂದಿಗೆ ಯಾತ್ರೆ ಬುಕ್ ಮಾಡಿದಾಗ, ಅಧಿಕೃತ ದೇವಸ್ಥಾನ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ ನಿಮ್ಮ ಟಿಕೆಟ್‌ಗಳನ್ನು ನಮ್ಮ ತಂಡವೇ ಬುಕ್ ಮಾಡಿಕೊಡುತ್ತದೆ.",
    "portal-ttd": "ತಿರುಪತಿ ದೇವಸ್ಥಾನ ವೆಬ್ ಪೋರ್ಟಲ್",
    "portal-srisailam": "ಶ್ರೀಶೈಲ ದೇವಸ್ಥಾನ ವೆಬ್‌ಸೈಟ್",
    "portal-guruvayur": "ಗುರುವಾಹೂರು ದೇವಸ್ವಂ",
    "portal-sabarimala": "ಶಬರಿಮಲೆ ವರ್ಚುವಲ್ ಕ್ಯೂ",
    "portal-booked": "ಬುಕ್ ಮಾಡಲಾಗಿದೆ",
    "sec-test-sub": "ಭಕ್ತರ ಅನುಭವಗಳು",
    "sec-test-title": "ಯಾತ್ರಿಕರು ಏನು ಹೇಳುತ್ತಾರೆ?",
    "test-q1": "\"ನಮ್ಮ ಹಿರಿಯ ಪೋಷಕರನ್ನು ಕುಂಭಕೋಣಂ ನವಗ್ರಹ ಯಾತ್ರೆಗೆ ಕಳುಹಿಸಿದ್ದೆವು. ಅವರ ಸುರಕ್ಷತೆ ಮತ್ತು ಊಟದ ಬಗ್ಗೆ ತುಂಬಾ ಚಿಂತೆ ಇತ್ತು. ಆದರೆ ನಗಲತ್ ಯಾತ್ರೆ ನಿಜಕ್ಕೂ ಒಂದು ವರದಾನ! ಚಾಲಕ ಸ್ವಂತ ಮಗನಂತೆ ನೋಡಿಕೊಂಡರು. ಹೋಟೆಲ್‌ಗಳು ತುಂಬಾ ಸ್ವಚ್ಛವಾಗಿದ್ದವು.\"",
    "test-auth1": "ಬೆಂಗಳೂರು (ಪೋಷಕರ ತೀರ್ಥಯಾತ್ರೆ)",
    "test-q2": "\"ಶಿವ ಪಂಚಭೂತ ಯಾತ್ರೆ ಯಾವುದೇ ಹಸಬಸ ಇಲ್ಲದೆ ಅತ್ಯಂತ ನಿಧಾನವಾಗಿ ಮತ್ತು ಸಲೀಸಾಗಿ ನಡೆಯಿತು. ಕಾಲಿನ ನೋವಿನಿಂದ ಬಳಲುತ್ತಿದ್ದ ನನಗೆ ಇದು ಅನುಕೂಲಕರವಾಗಿತ್ತು. ವಿ.ಐ.ಪಿ ಟಿಕೆಟ್‌ಗಳನ್ನು ಮುಂಚಿತವಾಗಿ ನೀಡಲಾಗಿತ್ತು.\"",
    "test-auth2": "ಚೆನ್ನೈ (ನಿವೃತ್ತ ಬ್ಯಾಂಕ್ ವ್ಯವಸ್ಥಾಪಕರು)",
    "test-q3": "\"ಕುಟುಂಬದೊಂದಿಗೆ ಪ್ರಯಾಣಿಸಲು ಅತ್ಯುತ್ತಮ ಸಂಸ್ಥೆ. ಕೇರಳದ ಯಾತ್ರೆಯನ್ನು ಅತ್ಯಂತ ಸಂತೋಷದಿಂದ ಮುಗಿಸಿದೆವು. ಈರುಳ್ಳಿ, ಬೆಳ್ಳುಳ್ಳಿ ಇಲ್ಲದ ಸಾತ್ವಿಕ ಊಟ ನೀಡಿದರು.\"",
    "test-auth3": "ಮುಂಬೈ (ಕುಟುಂಬದೊಂದಿಗೆ ಪ್ರಯಾಣಿಸಿದವರು)",
    "sec-faq-sub": "ಪ್ರಶ್ನೆಗಳು ಇವೆಯೇ?",
    "sec-faq-title": "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು",
    "faq-q1": "ಯಾತ್ರಾ ಮಾರ್ಗಗಳನ್ನು ಹೇಗೆ ಬದಲಾಯಿಸಬಹುದು? ಇತರ ದೇವಸ್ಥಾನಗಳನ್ನು ಸೇರಿಸಬಹುದೇ?",
    "faq-a1": "ಹೌದು, ಖಂಡಿತ. ನಾವು ಕಸ್ಟಮೈಸ್ಡ್ ಯಾತ್ರೆಗಳನ್ನು ಒದಗಿಸುತ್ತೇವೆ. ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿದ ನಂತರ ನಮ್ಮ ತಂಡ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ ಯಾತ್ರಾ ಪ್ರಣಾಳಿಕೆಯನ್ನು ಅಂತಿಮಗೊಳಿಸುತ್ತದೆ.",
    "faq-q2": "ಶಾರೀರಿಕ ತೊಂದರೆ ಇರುವ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಹೇಗೆ ನೆರವಾಗುತ್ತೀರಿ?",
    "faq-a2": "ಹಿರಿಯರ ಸುರಕ್ಷತೆ ನಮಗೆ ಮುಖ್ಯ. ನೆಲಮಹಡಿಯ ಕೊಠಡಿಗಳನ್ನು ಒದಗಿಸುತ್ತೇವೆ. ದೊಡ್ಡ ದೇವಸ್ಥಾನಗಳಲ್ಲಿ ವೀಲ್‌ಚೈರ್ ನೆರವನ್ನು ಒದಗಿಸುತ್ತೇವೆ.",
    "faq-q3": "ದೇವಸ್ಥಾನದ ವಿ.ಐ.ಪಿ ದರ್ಶನ ಟಿಕೆಟ್‌ಗಳನ್ನು ನೀವೇ ಬುಕ್ ಮಾಡಿಕೊಡುತ್ತೀರಾ?",
    "faq-a3": "ಹೌದು. ತಿರುಪತಿ, ಶ್ರೀಶೈಲಂ ಮುಂತಾದ ಪ್ರಮುಖ ದೇವಸ್ಥಾನಗಳ ವಿಶೇಷ ದರ್ಶನ ಟಿಕೆಟ್‌ಗಳನ್ನು ನಿಮ್ಮ ದಾಖಲೆಗಳ ಸಹಾಯದಿಂದ ನಮ್ಮ ತಂಡವೇ ಬುಕ್ ಮಾಡಿಕೊಡುತ್ತದೆ.",
    "faq-q4": "ಯಾತ್ರೆಯ ಊಟದ ವ್ಯವಸ್ಥೆ ಹೇಗಿರುತ್ತದೆ?",
    "faq-a4": "ನಾವು ಯಾತ್ರಿಕರಿಗೆ ಅತ್ಯುತ್ತಮ ಶುದ್ಧ ಶಾಕಾಹಾರಿ ಹೋಟೆಲ್‌ಗಳಲ್ಲಿ ಭೋಜನ ವ್ಯವಸ್ಥೆ ಮಾಡುತ್ತೇವೆ. ಈರುಳ್ಳಿ ಇಲ್ಲದ ಜೈನ್ ಆಹಾರ ಹಾಗೂ ಸಕ್ಕರೆ ಕಾಯಿಲೆ ಇರುವವರಿಗೆ ಸೂಕ್ತ ಆಹಾರ ನೀಡುತ್ತೇವೆ.",
    "faq-q5": "ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಯಾತ್ರೆ ಯೋಜನೆ ಹೇಗೆ ಸಾಗುತ್ತದೆ?",
    "faq-a5": "ಫಾರಂ ಭರ್ತಿ ಮಾಡಿ 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಚರ್ಚಿಸಿ' ಕ್ಲಿಕ್ ಮಾಡಿದಾಗ ನಿಮ್ಮ ಎಲ್ಲಾ ಮಾಹಿತಿಗಳಿರುವ ಸಂದೇಶ ಸಿದ್ಧವಾಗುತ್ತದೆ. ಅದನ್ನು ನಮಗೆ ಕಳುಹಿಸಿದ ನಂತರ ನಮ್ಮ ತಂಡ ಚರ್ಚೆಯನ್ನು ಮುಂದುವರೆಸುತ್ತದೆ.",
    "footer-desc": "ದಕ್ಷಿಣ ಭಾರತದ ಪವಿತ್ರ ಕ್ಷೇತ್ರಗಳಿಗೆ ಅತ್ಯಂತ ನಿಧಾನವಾಗಿ, ಆರಾಮದಾಯಕವಾಗಿ ಭಕ್ತಿ ಯಾತ್ರೆಯನ್ನು ಆಯೋಜಿಸುತ್ತೇವೆ. ಭಕ್ತರ ಸೌಕರ್ಯವೇ ನಮ್ಮ ಧ್ಯೇಯ.",
    "foot-hdr-circuits": "ಪವಿತ್ರ ಯಾತ್ರೆಗಳು",
    "foot-hdr-resources": "ಭಕ್ತರ ನೆರವು",
    "foot-hdr-contact": "ಸಂಪರ್ಕಿಸಿ",
    "foot-contact-loc": "ಮೈಲಾಪುರ್ ದೇವಸ್ಥಾನ ರಸ್ತೆ, ಚೆನ್ನೈ, ತಮಿಳುನಾಡು - 600004",
    "footer-copyright": "© 2026 ನಗಲತ್ ಡ್ರೀಮ್ ವೆಕೇಷನ್ಸ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ. vihartours.org ತತ್ತ್ವದಿಂದ ಪ್ರೇರಿತವಾಗಿದೆ.",
    "foot-privacy": "ಗೌಪ್ಯತಾ ನೀತಿ",
    "foot-terms": "ನಿಯಮಗಳು ಮತ್ತು ನಿಬಂಧನೆಗಳು"
  },
  ml: { // Malayalam
    "doc-title": "നഗലത് യാത്ര | പ്രീമിയം ദക്ഷിണേന്ത്യൻ തീർത്ഥാടന യാത്രാ പ്ലാനർ",
    "nav-circuits": "തീർത്ഥാടനങ്ങൾ",
    "nav-planner": "യാത്രാ പ്ലാനർ",
    "nav-senior-care": "മുതിർന്നവരുടെ സംരക്ഷണം",
    "nav-temple-guide": "ആലയ ഗൈഡ്",
    "nav-faqs": "ചോദ്യങ്ങൾ",
    "nav-plan-now": "പ്ലാൻ ചെയ്യുക",
    "hero-badge": "ദൈവിക തീർത്ഥാടന സേവനങ്ങൾ",
    "hero-title": "ആത്മനിർവൃതി നൽകുന്ന ദക്ഷിണേന്ത്യൻ തീർത്ഥാടനം",
    "hero-subtitle": "ദക്ഷിണേന്ത്യയിലെ പവിത്രമായ ക്ഷേത്രങ്ങളിലൂടെയുള്ള കസ്റ്റമൈസ്ഡ് തീർത്ഥാടനങ്ങൾ. കുടുംബങ്ങൾക്കായും മുതിർന്ന പൗരന്മാർക്കായും പ്രത്യേക പരിചരണത്തോടെ രൂപകൽപ്പന ചെയ്തത്.",
    "hero-btn-journey": "തീർത്ഥാടനം ആരംഭിക്കുക",
    "hero-btn-circuits": "യാത്രാ വഴികൾ കാണുക",
    "hero-feat-routes": "ആസൂത്രിത പാതകൾ",
    "hero-feat-senior": "മുതിർന്ന പൗരന്മാർക്ക് മുൻഗണന",
    "hero-feat-whatsapp": "വാട്സാപ്പ് പ്ലാനിംഗ്",
    "stats-yatras": "തീർത്ഥാടനങ്ങൾ പൂർത്തിയായി",
    "stats-temples": "വഴികാട്ടിയ ക്ഷേത്രങ്ങൾ",
    "stats-seniors": "തൃപ്തരായ മുതിർന്ന പൗരന്മാർ",
    "stats-itineraries": "കസ്റ്റമൈസ്ഡ് യാത്രകൾ",
    "sec-planner-sub": "യാത്രാ പ്ലാനർ",
    "sec-planner-title": "നിങ്ങളുടെ തീർത്ഥാടനം പ്ലാൻ ചെയ്യുക",
    "sec-planner-desc": "ക്ഷേത്ര ദർശന യാത്രകൾ നിങ്ങളുടെ ഇഷ്ടാനുസരണം പ്ലാൻ ചെയ്യുക. ആവശ്യങ്ങൾ ഞങ്ങളുമായി പങ്കുവെക്കൂ, ഞങ്ങൾ യാത്രാപദ്ധതി തയ്യാറാക്കാം.",
    "step-label-1": "ലക്ഷ്യം",
    "step-label-2": "വഴികൾ & തീയതികൾ",
    "step-label-3": "സൗകര്യം & പരിചരണം",
    "step-label-4": "പൂജകളുടെ വിവരങ്ങൾ",
    "step-label-5": "സ്ഥിരീകരിക്കുക",
    "step1-title": "നിങ്ങളുടെ തീർത്ഥാടനത്തിന്റെ പ്രധാന ലക്ഷ്യം എന്താണ്?",
    "step1-desc": "നിങ്ങളുടെ ആത്മീയ യാത്രയ്ക്ക് ഏറ്റവും അനുയോജ്യമായ ലക്ഷ്യം തിരഞ്ഞെടുക്കുക.",
    "purpose-gen-title": "സാധാരണ തീർത്ഥാടനം",
    "purpose-gen-desc": "ക്ഷേത്രദർശനം നടത്തുക, പൈതൃക സ്ഥലങ്ങൾ സന്ദർശിക്കുക, സമാധാനപരമായ ദർശനം നേടുക.",
    "purpose-rem-title": "പരിഹാര പൂജ & തർപ്പണം",
    "purpose-rem-desc": "ഗ്രഹദോഷ നിവാരണങ്ങൾ, ഹോമങ്ങൾ, രാമേശ്വരത്ത് പിതൃ തർപ്പണം പോലുള്ള ചടങ്ങുകൾ.",
    "purpose-shiva-title": "ശിവ പഞ്ചഭൂത സ്ഥലങ്ങൾ",
    "purpose-shiva-desc": "ഭൂമി, ജലം, അഗ്നി, വായു, ആകാശം എന്നിവയെ പ്രതിനിധീകരിക്കുന്ന അഞ്ച് ശിവക്ഷേത്രങ്ങളുടെ സന്ദർശനം.",
    "purpose-murugan-title": "അറുപടൈ വീട് തീർത്ഥാടനം",
    "purpose-murugan-desc": "തമിഴ്‌നാട്ടിലെ മുരുകന്റെ ആറ് പവിത്രമായ യുദ്ധ കേന്ദ്രങ്ങളിലേക്കുള്ള യാത്ര.",
    "btn-next": "അടുത്ത പടി",
    "btn-back": "പുറകോട്ട്",
    "step2-title": "നിങ്ങൾ എവിടെ നിന്ന് ആരംഭിക്കുന്നു, എത്ര ദിവസത്തേക്ക്?",
    "step2-desc": "പുറപ്പെടുന്ന സ്ഥലവും യാത്രയുടെ കാലാവധിയും നിശ്ചയിക്കുക.",
    "lbl-start-city": "പുറപ്പെടുന്ന നഗരം",
    "lbl-duration": "യാത്രാ കാലാവധി",
    "opt-dur-short": "3 മുതൽ 5 ദിവസം വരെ (ചെറിയ യാത്ര)",
    "opt-dur-std": "5 മുതൽ 7 ദിവസം വരെ (സാധാരണ യാത്ര)",
    "opt-dur-comp": "7 മുതൽ 10 ദിവസം വരെ (വിപുലമായ യാത്ര)",
    "opt-dur-long": "10 ദിവസത്തിൽ കൂടുതൽ (പൂർണ്ണ ദക്ഷിണേന്ത്യൻ യാത്ര)",
    "lbl-date": "യാത്ര ചെയ്യേണ്ട തീയതി",
    "lbl-target-states": "യാത്രയിലുൾപ്പെടുന്ന സംസ്ഥാനങ്ങൾ",
    "state-tn": "തമിഴ്‌നാട്",
    "state-kl": "കേരളം",
    "state-ka": "കർണാടക",
    "state-ap": "ആന്ധ്ര/തെലങ്കാന",
    "step3-title": "തീർത്ഥാടകരും യാത്രാ ക്ലാസ്സും",
    "step3-desc": "തീർത്ഥാടകരുടെ എണ്ണവും ആവശ്യമായ താമസ സൗകര്യങ്ങളും തിരഞ്ഞെടുക്കുക.",
    "lbl-pilgrim-count": "തീർത്ഥാടകരുടെ എണ്ണം",
    "lbl-travel-standard": "യാത്രാ ക്ലാസ്സുകൾ",
    "tier-std-title": "സാധാരണ ക്ലാസ്സ്",
    "tier-std-desc": "3-സ്റ്റാർ ഹോട്ടൽ, എസി സെഡാൻ കാർ",
    "tier-prem-title": "പ്രീമിയം ക്ലാസ്സ്",
    "tier-prem-desc": "4-സ്റ്റാർ ഹോട്ടൽ, ഇന്നോവ കാർ",
    "tier-lux-title": "ലക്ഷ്വറി / വി.ഐ.പി",
    "tier-lux-desc": "5-സ്റ്റാർ ഹോട്ടൽ, വി.ഐ.പി ദർശനം, എസ്‌യുവി കാർ",
    "senior-check-title": "മുതിർന്ന പൗരന്മാർ ഒപ്പമുണ്ടോ?",
    "senior-check-desc": "മുതിർന്നവർക്കായി പ്രത്യേക പരിചരണം, പതുക്കെയുള്ള യാത്ര, ഗ്രൗണ്ട് ഫ്ലോർ മുറികൾ എന്നിവ ഉറപ്പാക്കാൻ ഇത് ഓൺ ചെയ്യുക.",
    "senior-sub-options-title": "മുതിർന്നവർക്കാവശ്യമായ സഹായങ്ങൾ:",
    "senior-opt-rooms": "ഗ്രൗണ്ട് ഫ്ലോർ മുറികൾ / ലിഫ്റ്റ് സൗകര്യം",
    "senior-opt-wheelchair": "ക്ഷേത്ര പ്രവേശന കവാടങ്ങളിൽ വീൽചെയർ സൗകര്യം",
    "senior-opt-breaks": "വിശ്രമവേളകളോട് കൂടിയ പതുക്കെയുള്ള യാത്ര",
    "senior-opt-helper": "പ്രവേശന കവാടം വരെ ഡ്രൈവറുടെ/സഹായിയുടെ അനുഗമനം",
    "step4-title": "പ്രത്യേക പൂജകളും ചടങ്ങുകളും",
    "step4-desc": "യാത്രയ്ക്കിടയിൽ പ്രത്യേക പൂജകളോ വി.ഐ.പി ദർശനങ്ങളോ ബുക്ക് ചെയ്യേണ്ടതുണ്ടോ?",
    "lbl-pooja-needs": "ആവശ്യമായ പൂജാ സൗകര്യങ്ങൾ:",
    "pooja-vip-title": "വി.ഐ.പി ദർശനം",
    "pooja-vip-desc": "ഓൺലൈൻ മുൻകൂട്ടി ബുക്കിംഗ് ലഭ്യമായ ക്ഷേത്രങ്ങളിൽ വരി നിൽക്കുന്നത് ഒഴിവാക്കുക.",
    "pooja-arch-title": "അർച്ചന / അഭിഷേകം",
    "pooja-arch-desc": "കുടുംബാംഗങ്ങളുടെ പേരിൽ അർച്ചനയോ അഭിഷേകങ്ങളോ മുൻകൂട്ടി ബുക്ക് ചെയ്യുക.",
    "pooja-homa-title": "പരിഹാര ഹോമങ്ങൾ",
    "pooja-homa-desc": "ഗ്രഹദോഷ നിവാരണ പൂജകളും ഹോമങ്ങളും.",
    "pooja-ancestral-title": "പിതൃ കർമ്മങ്ങൾ",
    "pooja-ancestral-desc": "പുണ്യ തീർത്ഥങ്ങളിൽ പിതൃക്കൾക്കായി ചെയ്യേണ്ട ബലിതർപ്പണ ചടങ്ങുകൾ.",
    "lbl-custom-requests": "മറ്റു ക്ഷേത്ര ആവശ്യങ്ങളോ നിർദ്ദേശങ്ങളോ (ഓപ്ഷണൽ)",
    "placeholder-custom-notes": "ലിസ്റ്റിൽ ഇല്ലാത്ത ക്ഷേത്രങ്ങൾ ഉൾപ്പെടുത്തണോ, അല്ലെങ്കിൽ പ്രത്യേക വെജിറ്റേറിയൻ ഭക്ഷണം ആവശ്യമുണ്ടോ എന്ന് ഇവിടെ രേഖപ്പെടുത്തുക...",
    "btn-review-itinerary": "യാത്രാ വിവരങ്ങൾ പരിശോധിക്കുക",
    "step5-title": "നിങ്ങളുടെ യാത്രാ പദ്ധതിയുടെ വിവരങ്ങൾ",
    "step5-desc": "നിങ്ങൾ തിരഞ്ഞെടുത്തവ പരിശോധിക്കുക. വിവരങ്ങൾ വാട്സാപ്പ് വഴി സ്ഥിരീകരിക്കാൻ താഴെയുള്ള ബട്ടൺ ക്ലിക്ക് ചെയ്യുക.",
    "sum-lbl-purpose": "യാത്രയുടെ ലക്ഷ്യം",
    "sum-lbl-start": "തുടങ്ങുന്ന സ്ഥലം",
    "sum-lbl-duration": "യാത്രാ കാലാവധി",
    "sum-lbl-date": "യാത്രാ തീയതി",
    "sum-lbl-states": "ഉൾപ്പെടുന്ന സംസ്ഥാനങ്ങൾ",
    "sum-lbl-pilgrims": "തീർത്ഥാടകരുടെ എണ്ണം",
    "sum-lbl-tier": "യാത്രാ ക്ലാസ്സ്",
    "sum-lbl-seniors": "മുതിർന്നവരുടെ സഹായം",
    "sum-lbl-poojas": "ആവശ്യപ്പെട്ട പൂജകൾ:",
    "sum-lbl-notes": "പ്രത്യേക നിർദ്ദേശങ്ങൾ:",
    "btn-submit-wa": "വാട്സാപ്പ് വഴി സംസാരിച്ച് സ്ഥിരീകരിക്കുക",
    "or-submit-email": "അല്ലെങ്കിൽ ഈമെയിൽ വഴി അയക്കുക",
    "placeholder-name": "നിങ്ങളുടെ പേര്",
    "placeholder-phone": "ഫോൺ നമ്പർ",
    "btn-submit-email": "വിവരങ്ങൾ അന്വേഷിക്കുക",
    "sec-circuits-sub": "പുണ്യ സ്ഥലങ്ങൾ",
    "sec-circuits-title": "ആത്മീയ യാത്രാവഴികൾ",
    "sec-circuits-desc": "നിങ്ങളുടെ യാത്ര കൂടുതൽ ആത്മീയവും സൗകര്യപ്രദവുമാക്കാൻ വിദഗ്ധർ തയ്യാറാക്കിയ യാത്രാവഴികൾ.",
    "filter-all": "എല്ലാ സ്ഥലങ്ങളും",
    "filter-tn": "തമിഴ്‌നാട്",
    "filter-kl": "കേരളം",
    "filter-ka": "കർണാടക",
    "filter-ap": "ആന്ധ്ര പ്രദേശ്",
    "c1-badge": "ശിവ ക്ഷേത്രം",
    "c1-name-img": "പഞ്ചഭൂത സ്ഥലങ്ങൾ",
    "c1-duration": "7 ദിവസം / 6 രാത്രികൾ",
    "c1-title": "ശിവ പഞ്ചഭൂത സ്ഥലങ്ങൾ",
    "c1-summary": "ഭൂമി, ജലം, അഗ്നി, വായു, ആകാശം എന്നിവയെ പ്രതിനിധീകരിക്കുന്ന ദക്ഷിണേന്ത്യയിലെ അഞ്ച് പ്രശസ്ത ശിവക്ഷേത്രങ്ങൾ സന്ദർശിക്കുന്ന യാത്ര.",
    "c1-hl1": "ചിദംബരം നടരാജ ക്ഷേത്രം (ആകാശം)",
    "c1-hl2": "തിരുവണ്ണാമലൈ അരുണാചലേശ്വര ക്ഷേത്രം (അഗ്നി)",
    "c1-hl3": "കാളഹസ്തി (വായു) & കാഞ്ചീപുരം (ഭൂമി)",
    "c2-badge": "ജ്യോതിഷ യാത്ര",
    "c2-name-img": "നവഗ്രഹ ക്ഷേത്രങ്ങൾ",
    "c2-duration": "4 ദിവസം / 3 രാത്രികൾ",
    "c2-title": "കുംഭകോണം നവഗ്രഹ യാത്ര",
    "c2-summary": "കുംഭകോണത്തിന് ചുറ്റുമുള്ള ഒൻപത് ഗ്രഹക്ഷേത്രങ്ങളും കൃത്യമായ ക്രമത്തിൽ സന്ദർശിച്ച് ഗ്രഹദോഷങ്ങൾ പരിഹരിക്കാനുള്ള തീർത്ഥാടനം.",
    "c2-hl1": "സൂര്യനാർ കോവിൽ (സൂര്യൻ)",
    "c2-hl2": "തിങ്കളൂർ (ചന്ദ്രൻ) & വൈതീശ്വരൻ കോവിൽ (ചൊവ്വ)",
    "c2-hl3": "തിരുനല്ലാർ ശനി ക്ഷേത്രം (ശനി)",
    "c3-badge": "മുരുക ഭക്തി",
    "c3-name-img": "അറുപടൈ വീടുകൾ",
    "c3-duration": "6 ദിവസം / 5 രാത്രികൾ",
    "c3-title": "അറുപടൈ വീട് മുരുകൻ യാത്ര",
    "c3-summary": "മുരുകൻ സ്വാമിയുടെ ആറ് പുണ്യക്ഷേത്രങ്ങൾ ദർശനം നടത്തി ആത്മീയ ഉണർവ് നേടാനുള്ള യാത്ര.",
    "c3-hl1": "തിരുപ്പരൻകുണ്ട്രം & അഴകർ കോവിൽ",
    "c3-hl2": "തിരുച്ചെന്തൂർ സുബ്രഹ്മണ്യ സ്വാമി ക്ഷേത്രം",
    "c3-hl3": "പളനി, സ്വാമിമലൈ & പഴമുതിർച്ചോലൈ",
    "c5-badge": "തീരദേശ കർണാടക",
    "c5-name-img": "കർണാടക ക്ഷേത്രങ്ങൾ",
    "c5-duration": "6 ദിവസം / 5 രാത്രികൾ",
    "c5-title": "കർണാടക പൈതൃക ക്ഷേത്രയാത്ര",
    "c5-summary": "പശ്ചിമഘട്ടത്തിലൂടെയും കർണാടക തീരദേശങ്ങളിലൂടെയുമുള്ള ഐതിഹാസിക ക്ഷേത്രങ്ങളുടെ സന്ദർശനം.",
    "c5-hl1": "കൊല്ലൂർ മൂകാംബിക ക്ഷേത്രം",
    "c5-hl2": "ധർമ്മസ്ഥല മഞ്ജുനാഥ ക്ഷേത്രം & കുക്കെ സുബ്രഹ്മണ്യ ക്ഷേത്രം",
    "c5-hl3": "മുരുഡേശ്വർ ഭീമാകാര ശിവപ്രതിമ & ഉഡുപ്പി",
    "c6-badge": "വി.ഐ.പി ദർശനം",
    "c6-name-img": "ആന്ധ്ര ക്ഷേത്രങ്ങൾ",
    "c6-duration": "5 ദിവസം / 4 രാത്രികൾ",
    "c6-title": "തിരുപ്പതി ബാലാജി & ശ്രീശൈലം",
    "c6-summary": "തിരുമല വെങ്കിടേശ്വര സ്വാമിയുടെ വി.ഐ.പി ദർശനവും ജ്യോതിർലിംഗങ്ങളിൽ ഒന്നായ ശ്രീശൈലവും സന്ദർശിക്കുന്ന യാത്ര.",
    "c6-hl1": "തിരുമല തിരുപ്പതി ബാലാജി ദർശന ടിക്കറ്റ് സഹായം",
    "c6-hl2": "ശ്രീകാളഹസ്തി രാഹുകേതു ദോഷ പരിഹാര പൂജ",
    "c6-hl3": "ശ്രീശൈലം മല്ലികാർജ്ജുന ജ്യോതിർലിംഗം",
    "filter-north": "ഉത്തര ഭാരത തീർത്ഥാടനം",
    "c8-badge": "ഹിമാലയൻ പുണ്യയാത്ര",
    "c8-name-img": "അമർനാഥ് യാത്ര",
    "c8-duration": "7 ദിവസം / 6 രാത്രികൾ",
    "c8-title": "അമർനാഥ് യാത്ര & കാശ്മീർ",
    "c8-summary": "വൈഷ്ണോ ദേവി ദർശനം, ശ്രീനഗർ പര്യടനം എന്നിവയോടൊപ്പം അമർനാഥിലെ പവിത്രമായ മഞ്ഞുലിംഗ ദർശനവുമുള്ള ഹിമാലയൻ യാത്ര.",
    "c8-hl1": "വൈഷ്ണോ ദേവി അമ്മൻ ദർശനം",
    "c8-hl2": "അമർനാഥ് ഗുഹ വി.ഐ.പി ഹെലികോപ്റ്റർ ദർശനം",
    "c8-hl3": "ഹൗസ് ബോട്ട് താമസം & ഗുൽമാർഗ് യാത്ര",
    "c9-badge": "ആത്മീയ പൈതൃകം",
    "c9-name-img": "കാശിയും അയോധ്യയും",
    "c9-duration": "5 ദിവസം / 4 രാത്രികൾ",
    "c9-title": "അയോധ്യ, കാശി & ഗയ തീർത്ഥാടനം",
    "c9-summary": "ശ്രീരാമന്റെ ജന്മസ്ഥലമായ അയോധ്യ, കാശി വിശ്വനാഥ ക്ഷേത്രം, ഗയയിലെ പിതൃതർപ്പണം എന്നിവ ഉൾപ്പെടുന്ന പുണ്യയാത്ര.",
    "c9-hl1": "കാശി വിശ്വനാഥനും ഗംഗാ ആരതിയും",
    "c9-hl2": "അയോധ്യ ശ്രീരാമ ക്ഷേത്ര ദർശനം",
    "c9-hl3": "ഗയ വിഷ്ണുപാദം പിതൃതർപ്പണം",
    "c10-badge": "വിമാന പാക്കേജ്",
    "c10-name-img": "ഷിർദ്ദി ഫ്ലൈറ്റ് യാത്ര",
    "c10-duration": "2 ദിവസം / 1 രാത്രി",
    "c10-title": "ഷിർദ്ദി ശീഘ്ര ഫ്ലൈറ്റ് യാത്ര",
    "c10-summary": "ചെന്നൈയിൽ നിന്നും ഷിർദ്ദിയിലേക്ക് വിമാനം വഴി വേഗത്തിലും എളുപ്പത്തിലും പോയി സായിബാബയെ ദർശിക്കാനുള്ള പാക്കേജ്.",
    "c10-hl1": "ഇരുവശത്തേക്കുമുള്ള ഫ്ലൈറ്റ് ടിക്കറ്റുകൾ",
    "c10-hl2": "സായിബാബ സമാധി മന്ദിർ വി.ഐ.പി ദർശനം",
    "c10-hl3": "മികച്ച താമസവും ഏസി വാഹനവും",
    "btn-view-itinerary": "യാത്രാപദ്ധതി കാണുക",
    "btn-book-circuit": "യാത്ര ബുക്ക് ചെയ്യുക",
    "sec-senior-sub": "മുതിർന്നവരോടുള്ള കരുതൽ",
    "sec-senior-title": "മുതിർന്നവർക്ക് മുൻഗണന: സുരക്ഷിത യാത്ര",
    "sec-senior-desc": "തീർത്ഥാടനങ്ങൾ മുതിർന്നവർക്ക് ശാരീരികമായി ബുദ്ധിമുട്ടുണ്ടാക്കാം എന്ന് മനസ്സിലാക്കി ഞങ്ങൾ യാത്രകൾ വളരെ പതുക്കെയും സൗകര്യപ്രദമായും രൂപകൽപ്പന ചെയ്യുന്നു.",
    "bubble-slow": "പതുക്കെയുള്ള യാത്ര",
    "bubble-wheelchair": "വീൽചെയർ സഹായം",
    "bubble-hotel": "ക്ഷേത്രത്തിനടുത്ത താമസസ്ഥലം",
    "bubble-food": "ശാകാഹാര ഭക്ഷണം",
    "care-f1-title": "വി.ഐ.പി ദർശനവും വീൽചെയർ സഹായവും",
    "care-f1-desc": "ക്ഷേത്രങ്ങളിൽ വരി നിൽക്കുന്നത് ഒഴിവാക്കാൻ വീൽചെയറും വി.ഐ.പി ശീഘ്ര ദർശന ടിക്കറ്റുകളും ഞങ്ങൾ ക്രമീകരിക്കുന്നു.",
    "care-f2-title": "ക്ഷേത്രത്തിനടുത്തുള്ള ഗ്രൗണ്ട് ഫ്ലോർ മുറികൾ",
    "care-f2-desc": "ക്ഷേത്ര ഗോപുരങ്ങളിലേക്ക് നടക്കാവുന്ന ദൂരത്തിലുള്ള ഹോട്ടലുകളിൽ ഗ്രൗണ്ട് ഫ്ലോർ മുറികൾ നൽകുന്നു.",
    "care-f3-title": "കയറി ഇറങ്ങാൻ എളുപ്പമുള്ള വാഹനങ്ങൾ",
    "care-f3-desc": "മുതിർന്നവർക്ക് കയറി ഇറങ്ങാൻ എളുപ്പമുള്ള ഇന്നോവ കാറുകളും പക്വതയുള്ള ഡ്രൈവർമാരും.",
    "care-f4-title": "ശുദ്ധമായ സാത്വിക വെജിറ്റേറിയൻ ഭക്ഷണം",
    "care-f4-desc": "ഉള്ളി, വെളുത്തുള്ളി എന്നിവ ഒഴിവാക്കിയുള്ള സാത്വിക ഭക്ഷണമോ പ്രത്യേക പഥ്യഭക്ഷണമോ നൽകുന്നു.",
    "sec-guide-sub": "ആത്മീയ മാർഗ്ഗനിർദ്ദേശങ്ങൾ",
    "sec-guide-title": "ക്ഷേത്ര ആചാരങ്ങളും നിയമാവലികളും",
    "sec-guide-desc": "ദക്ഷിണേന്ത്യൻ ക്ഷേത്രങ്ങൾ സന്ദർശിക്കുമ്പോൾ പാലിക്കേണ്ട വസ്ത്രധാരണ രീതികളെയും സമയക്രമങ്ങളെയും കുറിച്ചുള്ള വിവരങ്ങൾ.",
    "tab-hdr-dress": "വസ്ത്രധാരണ രീതി",
    "tab-hdr-timings": "ക്ഷേത്ര സമയം",
    "tab-hdr-darshan": "ഓൺലൈൻ ടിക്കറ്റ് ബുക്കിംഗ്",
    "dress-title": "പരമ്പരാഗത വസ്ത്രധാരണ രീതികൾ",
    "dress-desc": "കേരളത്തിലെയും തമിഴ്നാട്ടിലെയും ക്ഷേത്രങ്ങളിൽ വസ്ത്രധാരണത്തിൽ കർശനമായ ശുദ്ധി പാലിക്കേണ്ടതുണ്ട്.",
    "dress-l1": "പുരുഷന്മാർക്ക്: ധോത്തി (മുണ്ടും മേൽമുണ്ടും) അല്ലെങ്കിൽ പൈജാമ. ജീൻസ്, പാന്റുകൾ, ലുങ്കികൾ എന്നിവ ഗർഭഗൃഹ പ്രവേശനത്തിന് അനുവദിക്കില്ല. കേരളത്തിലെ പല ക്ഷേത്രങ്ങളിലും പുരുഷന്മാർ ഷർട്ട് ധരിക്കാൻ പാടില്ല.",
    "dress-l2": "സ്ത്രീകൾക്ക്: സാരി, പാവടയും ബ്ലൗസും അല്ലെങ്കിൽ ദുപ്പട്ടയുള്ള ചുരിദാർ. ജീൻസ്, ലെഗ്ഗിൻസ് എന്നിവ അനുവദനീയമല്ല.",
    "dress-l3": "ഇലക്ട്രോണിക് ഉപകരണങ്ങൾ: മൊബൈൽ ഫോൺ, ക്യാമറ, ലെതർ വാലറ്റുകൾ എന്നിവ ക്ഷേത്രത്തിനകത്ത് നിരോധിച്ചിരിക്കുന്നു.",
    "proto-card-title": "ചെയ്യേണ്ടതും അരുതാത്തതുമായ കാര്യങ്ങൾ",
    "proto-do-1": "നേർത്ത കട്ടി കുറഞ്ഞ കോട്ടൺ വസ്ത്രങ്ങൾ ധരിക്കുക.",
    "proto-do-2": "ക്ഷേത്രത്തിൽ പ്രവേശിക്കുന്നതിന് മുൻപ് കൈകാലുകൾ കഴുകുക.",
    "proto-dont-1": "ക്ഷേത്രത്തിനകത്ത് ഫോട്ടോയോ വീഡിയോയോ എടുക്കരുത്.",
    "proto-dont-2": "ലെതർ ബെൽറ്റുകൾ, ബാഗുകൾ, ഫോൺ എന്നിവ അകത്ത് കൊണ്ടുപോകരുത്.",
    "time-title": "ക്ഷേത്രങ്ങളുടെ ദിനചര്യ സമയക്രമം",
    "time-desc": "ക്ഷേത്രങ്ങൾ ജ്യോതിഷ സമയങ്ങളനുസരിച്ചാണ് പ്രവർത്തിക്കുന്നത്. ഉച്ചസമയത്ത് അടച്ചിരിക്കാറുണ്ട്.",
    "time-l1": "രാവിലത്തെ സെഷൻ: സാധാരണയായി രാവിലെ 5:00 മുതൽ ഉച്ചയ്ക്ക് 12:00 വരെ. രാവിലെ 5:30 നുള്ള വിശ്വരൂപ ദർശനം അതിവിശിഷ്ടമാണ്.",
    "time-l2": "ഉച്ചയ്ക്കുള്ള ഇടവേള: ഉച്ചയ്ക്ക് 12:00 മുതൽ വൈകുന്നേരം 4:00 വരെ ക്ഷേത്രങ്ങൾ അടച്ചിരിക്കും.",
    "time-l3": "വൈകുന്നേരത്തെ സെഷൻ: വൈകുന്നേരം 4:00 മുതൽ രാത്രി 8:30 വരെ ദർശനമുണ്ടായിരിക്കും.",
    "time-pro-tip": "പ്രധാന നിർദ്ദേശം:",
    "time-tip-text": "വൈകുന്നേരം ക്ഷേത്രം തുറക്കുന്നതിന് മുൻപ് തന്നെ യാത്രികർക്ക് ഹോട്ടലിൽ വിശ്രമിക്കാൻ തക്കവണ്ണം യാത്രകൾ ക്രമീകരിക്കുന്നു.",
    "th-pooja": "പൂജയുടെ പേര്",
    "th-time": "സമയം",
    "th-signif": "പ്രാധാന്യം",
    "td-p1": "സുപ്രഭാതം",
    "td-s1": "ക്ഷേത്ര ഉണർത്തൽ ചടങ്ങ്",
    "td-p2": "ഉഷഃപൂജ",
    "td-s2": "രാവിലത്തെ പൂജകൾ",
    "td-p3": "ഉച്ചപ്പൂജ",
    "td-s3": "ഉച്ചപ്പൂജ നേദ്യം",
    "td-p4": "ദീപാരാധന",
    "td-s4": "വൈകുന്നേരത്തെ ദീപാരാധന",
    "td-p5": "അത്താഴപൂജ",
    "td-s5": "രാത്രി നടയടയ്ക്കൽ ചടങ്ങ്",
    "ticket-title": "ഓൺലൈൻ ടിക്കറ്റ് ബുക്കിംഗ് വിവരങ്ങൾ",
    "ticket-desc": "വരി നിന്ന് സമയം കളയാതിരിക്കാൻ മുൻകൂട്ടി ടിക്കറ്റുകൾ ബുക്ക് ചെയ്യുന്നത് എപ്പോഴും ഉപകാരപ്പെടും.",
    "ticket-l1": "തിരുപ്പതി ബാലാജി: 300 രൂപയുടെ പ്രത്യേക ദർശന ടിക്കറ്റുകൾ 3 മാസം മുൻപ് തന്നെ ടിടിഡി സൈറ്റിൽ റിലീസ് ചെയ്യും. ആധാർ കാർഡ് നിർബന്ധമാണ്.",
    "ticket-l2": "ശ്രീശൈലം, ശ ശബരിമല, ഗുരുവായൂർ: പ്രത്യേക ദർശനത്തിനും പൂജകൾക്കുമായി ഓൺലൈൻ പോർട്ടലുകൾ വഴി ബുക്ക് ചെയ്യാം.",
    "ticket-l3": "ഞങ്ങളുടെ സഹായം: നിങ്ങൾ ഞങ്ങളോടൊപ്പം യാത്ര ബുക്ക് ചെയ്യുമ്പോൾ, ഔദ്യോഗിക ക്ഷേത്ര വെബ്‌സൈറ്റുകളിൽ ടിക്കറ്റുകൾ ഞങ്ങളുടെ ടീം ബുക്ക് ചെയ്തു തരും.",
    "portal-ttd": "തിരുപ്പതി ദേവസ്ഥാനം പോർട്ടൽ",
    "portal-srisailam": "ശ്രീശൈലം ക്ഷേത്രം വെബ്‌സൈറ്റ്",
    "portal-guruvayur": "ഗുരുവായൂർ ദേവസ്വം",
    "portal-sabarimala": "ശബരിമല വെർച്വൽ ക്യൂ",
    "portal-booked": "ബുക്ക് ചെയ്തു",
    "sec-test-sub": "തീർത്ഥാടകരുടെ അനുഭവങ്ങൾ",
    "sec-test-title": "ഭക്തരുടെ പ്രതികരണങ്ങൾ",
    "test-q1": "\"ഞങ്ങളുടെ പ്രായമായ മാതാപിതാക്കളെ കുംഭകോണം നവഗ്രഹ യാത്രയ്ക്ക് അയച്ചു. അവരുടെ സുരക്ഷിതത്വത്തെക്കുറിച്ചും ഭക്ഷണത്തെക്കുറിച്ചും ആശങ്കയുണ്ടായിരുന്നു. എന്നാൽ നഗലത് യാത്ര വളരെ മികച്ച രീതിയിലാണ് ഇത് ചെയ്തത്! ഡ്രൈവർ ഒരു മകനെപ്പോലെ കൂടെയുണ്ടായിരുന്നു.\"",
    "test-auth1": "ബെംഗളൂരു (മാതാപിതാക്കളുടെ തീർത്ഥാടനം)",
    "test-q2": "\"ശിവ പഞ്ചഭൂത യാത്ര യാതൊരു തിടുക്കവുമില്ലാതെ ശാന്തമായി നടന്നു. വാത സംബന്ധമായ ബുദ്ധിമുട്ടുള്ള എനിക്ക് വളരെ ഉപകാരപ്രദമായിരുന്നു പതുക്കെയുള്ള യാത്രാരീതി. വി.ഐ.പി ടിക്കറ്റുകൾ മുൻകൂട്ടി വാങ്ങിയിരുന്നു.\"",
    "test-auth2": "ചെന്നൈ (റിട്ടയേർഡ് ബാങ്ക് മാനേജർ)",
    "test-q3": "\"കുടുംബങ്ങൾക്ക് അനുയോജ്യമായ സേവനം. കേരളിയിലെ ക്ഷേത്രങ്ങൾ സന്ദർശിച്ചു. കാറുകൾ വൃത്തിയുള്ളതായിരുന്നു. ഉള്ളിയും വെളുത്തുള്ളിയും ഇല്ലാത്ത നല്ല വെജിറ്റേറിയൻ ഭക്ഷണം നൽകി.\"",
    "test-auth3": "മുംബൈ (കുടുംബത്തോടൊപ്പം യാത്ര ചെയ്തയാൾ)",
    "sec-faq-sub": "ചോദ്യങ്ങളുണ്ടോ?",
    "sec-faq-title": "പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ",
    "faq-q1": "യാത്രാവഴികൾ മാറ്റാൻ കഴിയുമോ? മറ്റു ക്ഷേത്രങ്ങൾ ഉൾപ്പെടുത്താമോ?",
    "faq-a1": "അതെ, തീർച്ചയായും. നിങ്ങളുടെ താല്പര്യത്തിനനുസരിച്ച് യാത്രാ പദ്ധതികൾ മാറ്റാം. ഞങ്ങളുടെ പ്രതിനിധി നിങ്ങളെ ഫോണിൽ ബന്ധപ്പെട്ട് പുതിയ പ്ലാൻ തയ്യാറാക്കി തരും.",
    "faq-q2": "മുതിർന്ന പൗരന്മാർക്ക് എന്ത് പിന്തുണയാണ് നൽകുന്നത്?",
    "faq-a2": "മുതിർന്നവരുടെ സുരക്ഷിതത്വത്തിനാണ് മുൻഗണന. ഗ്രൗണ്ട് ഫ്ലോർ മുറികൾ, വലിയ ക്ഷേത്രങ്ങളിൽ വീൽചെയർ സൗകര്യം എന്നിവ നൽകുന്നു.",
    "faq-q3": "ക്ഷേത്രങ്ങളിലെ വി.ഐ.പി ടിക്കറ്റുകൾ നിങ്ങളാണോ എടുക്കുന്നത്?",
    "faq-a3": "അതെ. തിരുപ്പതി, ശ്രീശൈലം പോലെയുള്ള വലിയ ക്ഷേത്രങ്ങളിലെ പ്രത്യേക ദർശന ടിക്കറ്റുകൾ മുൻകൂട്ടി ഞങ്ങളുടെ ടീം എടുത്തു തരും.",
    "faq-q4": "യാത്രയിലെ ഭക്ഷണ സൗകര്യം എങ്ങനെയാണ്?",
    "faq-a4": "ശുദ്ധമായ വെജിറ്റേറിയൻ ഹോട്ടലുകളിൽ നിന്നുമാത്രമേ ഭക്ഷണം ക്രമീകരിക്കുകയുള്ളൂ. പ്രത്യേക പഥ്യഭക്ഷണം ആവശ്യമെങ്കിൽ നൽകും.",
    "faq-q5": "വാട്സാപ്പ് വഴി യാത്രാ പ്ലാനിംഗ് എങ്ങനെയാണ് ചെയ്യുന്നത്?",
    "faq-a5": "ഫാരം പൂരിപ്പിച്ച് ബട്ടൺ ക്ലിക്ക് ചെയ്യുമ്പോൾ സന്ദേശം വാട്സാപ്പിൽ സജ്ജമാകും. അത് ഞങ്ങൾക്ക് അയച്ചാൽ യാത്രാ വിദഗ്ദ്ധർ നിങ്ങളുമായി ബന്ധപ്പെടും.",
    "footer-desc": "ദക്ഷിണേന്ത്യൻ പവിത്ര ക്ഷേത്രങ്ങളിലേക്ക് സുരക്ഷിതവും നിദാനവുമായ ആത്മീയ തീർത്ഥാടനങ്ങൾ ഞങ്ങൾ ഒരുക്കുന്നു. ഭക്തരുടെ സൗകര്യമാണ് ഞങ്ങളുടെ ലക്ഷ്യം.",
    "foot-hdr-circuits": "തീർത്ഥാടനങ്ങൾ",
    "foot-hdr-resources": "ആത്മീയ വിഭവങ്ങൾ",
    "foot-hdr-contact": "ബന്ധപ്പെടുക",
    "foot-contact-loc": "മൈലാപ്പൂർ ടെമ്പിൾ റോഡ്, ചെന്നൈ, തമിഴ്‌നാട് - 600004",
    "footer-copyright": "© 2026 നഗലത് ഡ്രീം വെക്കേഷൻസ്. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം. vihartours.org തത്ത്വങ്ങളാൽ പ്രചോദിതം.",
    "foot-privacy": "സ്വകാര്യതാ നയം",
    "foot-terms": "നിബന്ധനകളും വ്യവസ്ഥകളും"
  },
  hi: { // Hindi
    "doc-title": "नगलथ यात्रा | प्रीमियम दक्षिण भारतीय मंदिर यात्रा एवं तीर्थ योजनाकार",
    "nav-circuits": "पवित्र सर्किट",
    "nav-planner": "यात्रा योजनाकार",
    "nav-senior-care": "वरिष्ठ नागरिक देखभाल",
    "nav-temple-guide": "मंदिर गाइड",
    "nav-faqs": "अक्सर पूछे जाने वाले प्रश्न",
    "nav-plan-now": "योजना बनाएं",
    "hero-badge": "दिव्य तीर्थयात्रा सेवाएँ",
    "hero-title": "दिव्य दक्षिण भारतीय आध्यात्मिक तीर्थयात्रा",
    "hero-subtitle": "दक्षिण भारत के पवित्र मंदिरों के माध्यम से अनुकूलित यात्राएँ। परिवारों के लिए और विशेष रूप से वरिष्ठ नागरिकों की सुविधा के लिए डिज़ाइन किया गया।",
    "hero-btn-journey": "अपनी पवित्र यात्रा शुरू करें",
    "hero-btn-circuits": "पवित्र सर्किट देखें",
    "hero-feat-routes": "नियोजित मार्ग",
    "hero-feat-senior": "वरिष्ठ नागरिकों को प्राथमिकता",
    "hero-feat-whatsapp": "व्हाट्सएप योजना",
    "stats-yatras": "पूरी की गई यात्राएं",
    "stats-temples": "मार्गदर्शित मंदिर",
    "stats-seniors": "संतुष्ट वरिष्ठ नागरिक",
    "stats-itineraries": "अनुकूलित यात्रा कार्यक्रम",
    "sec-planner-sub": "कस्टम यात्रा योजनाकार",
    "sec-planner-title": "अपनी पवित्र यात्रा की योजना बनाएं",
    "sec-planner-desc": "अपनी अनुकूलित मंदिर यात्रा बनाएं। अपनी प्राथमिकताएं हमारे साथ साझा करें, हम एक व्यक्तिगत यात्रा कार्यक्रम तैयार करेंगे।",
    "step-label-1": "उद्देश्य",
    "step-label-2": "मार्ग और तारीखें",
    "step-label-3": "सुविधा और देखभाल",
    "step-label-4": "पूजा के विकल्प",
    "step-label-5": "अंतिम रूप दें",
    "step1-title": "आपकी तीर्थयात्रा का मुख्य उद्देश्य क्या है?",
    "step1-desc": "आध्यात्मिक उद्देश्य चुनें जो आपकी यात्रा के लिए सबसे उपयुक्त हो।",
    "purpose-gen-title": "सामान्य तीर्थयात्रा",
    "purpose-gen-desc": "आशीर्वाद प्राप्त करें, ऐतिहासिक मंदिरों के दर्शन करें और शांतिपूर्ण दर्शन का अनुभव करें।",
    "purpose-rem-title": "परिहार पूजा और तर्पण",
    "purpose-rem-desc": "ग्रह दोष निवारण पूजा, होम और रामेश्वरम में पितृ तर्पण जैसे अनुष्ठान।",
    "purpose-shiva-title": "शिव पंचभूत स्थल",
    "purpose-shiva-desc": "पृथ्वी, जल, अग्नि, वायु और आकाश को दर्शाने वाले पांच प्राचीन शिव मंदिरों के दर्शन।",
    "purpose-murugan-title": "आरुपदै वीदु यात्रा",
    "purpose-murugan-desc": "तमिलनाडु में भगवान मुरुगन के छह पवित्र धामों की आध्यात्मिक तीर्थयात्रा।",
    "btn-next": "अगला चरण",
    "btn-back": "पीछे",
    "step2-title": "आप कहां से शुरू करते हैं और कितने दिनों के लिए?",
    "step2-desc": "प्रारंभिक शहर और यात्रा की अवधि तय करें।",
    "lbl-start-city": "प्रारंभिक शहर",
    "lbl-duration": "यात्रा की अवधि",
    "opt-dur-short": "3 से 5 दिन (छोटा मार्ग)",
    "opt-dur-std": "5 to 7 दिन (मानक मार्ग)",
    "opt-dur-comp": "7 से 10 दिन (विस्तृत यात्रा)",
    "opt-dur-long": "10 दिन से अधिक (पूर्ण दक्षिण यात्रा)",
    "lbl-date": "यात्रा की तारीख",
    "lbl-target-states": "कवर किए जाने वाले राज्य",
    "state-tn": "तमिलनाडु",
    "state-kl": "केरल",
    "state-ka": "कर्नाटक",
    "state-ap": "आंध्र/तेलंगाना",
    "step3-title": "यात्री और सुविधा श्रेणियाँ",
    "step3-desc": "यात्रियों की संख्या और होटल सुविधा स्तर का चयन करें।",
    "lbl-pilgrim-count": "यात्रियों की संख्या",
    "lbl-travel-standard": "यात्रा की श्रेणी",
    "tier-std-title": "मानक श्रेणी",
    "tier-std-desc": "3-स्टार होटल, एसी सेडान कार",
    "tier-prem-title": "प्रीमियम श्रेणी",
    "tier-prem-desc": "4-स्टार होटल, इनोवा कार",
    "tier-lux-title": "लक्जरी / वीआईपी",
    "tier-lux-desc": "5-स्टार होटल, वीआईपी दर्शन, एसयूवी कार",
    "senior-check-title": "क्या वरिष्ठ नागरिक आपके साथ यात्रा कर रहे हैं?",
    "senior-check-desc": "वरिष्ठ नागरिकों की सुविधा के लिए विशेष सेवाएं, धीमी गति से यात्रा और भूतल कमरों के लिए इसे ऑन करें।",
    "senior-sub-options-title": "आवश्यक वरिष्ठ नागरिक सहायता सेवाएं:",
    "senior-opt-rooms": "भूतल (ग्राउंड फ्लोर) कमरे / लिफ्ट की सुविधा",
    "senior-opt-wheelchair": "मंदिर प्रवेश पर व्हीलचेयर सहायता",
    "senior-opt-breaks": "धीमी गति से यात्रा (अधिक विश्राम समय के साथ)",
    "senior-opt-helper": "मंदिर के प्रवेश द्वार तक ड्राइवर/सहायक का साथ",
    "step4-title": "विशेष पूजा और अनुष्ठान",
    "step4-desc": "यात्रा के दौरान विशेष पूजा या दर्शन टिकट बुक कराना चाहते हैं?",
    "lbl-pooja-needs": "आवश्यक पूजा सुविधाएं:",
    "pooja-vip-title": "वीआईपी त्वरित दर्शन",
    "pooja-vip-desc": "ऑनलाइन बुकिंग उपलब्ध मंदिरों में कतारों से बचना।",
    "pooja-arch-title": "अर्चना / अभिषेक",
    "pooja-arch-desc": "परिवार के सदस्यों के नाम पर अभिषेक या अर्चना समय बुक करना।",
    "pooja-homa-title": "दोष निवारण होम",
    "pooja-homa-desc": "ग्रह दोष शांति पूजा और अन्य विशेष हवन।",
    "pooja-ancestral-title": "पितृ तर्पण",
    "pooja-ancestral-desc": "पुण्य नदियों के किनारे पितृ देवों को तर्पण और पिंडदान।",
    "lbl-custom-requests": "अन्य मंदिर आवश्यकताएँ या टिप्पणियाँ (वैकल्पिक)",
    "placeholder-custom-notes": "यदि आप सूची में नहीं दिए गए मंदिरों की यात्रा करना चाहते हैं या भोजन के संबंध में विशेष आवश्यकताएं हैं, तो यहां लिखें...",
    "btn-review-itinerary": "यात्रा विवरण देखें",
    "step5-title": "आपकी कस्टम यात्रा का सारांश",
    "step5-desc": "अपने विकल्पों की समीक्षा करें। विवरण साझा करने के लिए 'व्हाट्सएप पर बात करें' बटन पर क्लिक करें।",
    "sum-lbl-purpose": "यात्रा का उद्देश्य",
    "sum-lbl-start": "शुरुआती शहर",
    "sum-lbl-duration": "यात्रा की अवधि",
    "sum-lbl-date": "प्रस्थान तिथि",
    "sum-lbl-states": "कवर किए जाने वाले राज्य",
    "sum-lbl-pilgrims": "यात्रियों की संख्या",
    "sum-lbl-tier": "यात्रा की श्रेणी",
    "sum-lbl-seniors": "वरिष्ठ नागरिक सहायता",
    "sum-lbl-poojas": "अनुरोधित पूजाएं:",
    "sum-lbl-notes": "विशेष टिप्पणियाँ:",
    "btn-submit-wa": "व्हाट्सएप के माध्यम से चर्चा करें और अंतिम रूप दें",
    "or-submit-email": "या ईमेल द्वारा सबमिट करें",
    "placeholder-name": "आपका नाम",
    "placeholder-phone": "मोबाइल नंबर",
    "btn-submit-email": "पूछताछ भेजें",
    "sec-circuits-sub": "पवित्र स्थान",
    "sec-circuits-title": "पवित्र यात्रा मार्ग",
    "sec-circuits-desc": "आध्यात्मिक अनुभव और बुजुर्गों की सुविधा के अनुसार इन यात्रा मार्गों को तैयार किया गया है।",
    "filter-all": "सभी क्षेत्र",
    "filter-tn": "तमिलनाडु",
    "filter-kl": "केरल",
    "filter-ka": "कर्नाटक",
    "filter-ap": "आंध्र प्रदेश",
    "c1-badge": "शिव क्षेत्र",
    "c1-name-img": "पंचभूत स्थल",
    "c1-duration": "7 दिन / 6 रातें",
    "c1-title": "शिव पंचभूत स्थल",
    "c1-summary": "पृथ्वी, जल, अग्नि, वायु और आकाश को दर्शाने वाले दक्षिण भारत के पांच पवित्र शिव मंदिरों की तीर्थयात्रा।",
    "c1-hl1": "चिदंबरम नटराज मंदिर (आकाश)",
    "c1-hl2": "तिरुवन्नामलाई अरुणाचलेश्वर मंदिर (अग्नि)",
    "c1-hl3": "श्रीकालाहस्ती (वायु) और कांचीपुरम (पृथ्वी)",
    "c2-badge": "ज्योतिषीय यात्रा",
    "c2-name-img": "नवग्रह मंदिर",
    "c2-duration": "4 दिन / 3 रातें",
    "c2-title": "कुंभकोणम नवग्रह मंदिर यात्रा",
    "c2-summary": "कुंभकोणम के आसपास के नौ ग्रह मंदिरों के दर्शन करके कुंडली के दोषों का निवारण करने वाली एक पवित्र यात्रा।",
    "c2-hl1": "सूर्यनार कोविल (सूर्य मंदिर)",
    "c2-hl2": "तिंगलूर (चंद्र) और वैतीश्वरन कोविल (मंगल)",
    "c2-hl3": "तिरुमल्लार शनिश्वर मंदिर (शनि मंदिर)",
    "c3-badge": "सुब्रमण्यम भक्ति",
    "c3-name-img": "आरुपदै वीदु",
    "c3-duration": "6 दिन / 5 रातें",
    "c3-title": "आरुपदै वीदु मुरुगन यात्रा",
    "c3-summary": "भगवान मुरुगन के छह पवित्र शक्ति केंद्रों के दर्शन करने वाली एक पावन यात्रा।",
    "c3-hl1": "तिरुपरमकुंद्रम और अलगर कोविल",
    "c3-hl2": "तिरुचेंदूर सुब्रमण्यम स्वामी तटीय मंदिर",
    "c3-hl3": "पलानी, स्वामीमलाई और पलमुदिर्चोलई",
    "c5-badge": "तटीय कर्नाटक",
    "c5-name-img": "कर्नाटक मंदिर",
    "c5-duration": "6 दिन / 5 रातें",
    "c5-title": "तटीय कर्नाटक और पश्चिमी घाट के मंदिर",
    "c5-summary": "पश्चिमी घाट और अरब सागर के तट पर स्थित ऐतिहासिक आध्यात्मिक स्थलों के दर्शन।",
    "c5-hl1": "कोल्लूर मूकांबिका मंदिर",
    "c5-hl2": "धर्मस्थल मंजूनाथ स्वामी और कुक्के सुब्रमण्यम मंदिर",
    "c5-hl3": "मुरुदेश्वर विशाल शिव प्रतिमा और उडुपी",
    "c6-badge": "वीआईपी दर्शन",
    "c6-name-img": "आंध्र मंदिर",
    "c6-duration": "5 दिन / 4 रातें",
    "c6-title": "तिरुपति बालाजी और श्रीशैलम",
    "c6-summary": "तिरुमला वेंकटेश्वर स्वामी के त्वरित वीआईपी दर्शन और द्वादश ज्योतिर्लिंगों में से एक श्रीशैलम मल्लिकार्जुन स्वामी के दर्शन।",
    "c6-hl1": "तिरुमला तिरुपति बालाजी शघ्र दर्शन सहायता",
    "c6-hl2": "श्रीकालाहस्ती राहु केतु निवारण पूजा",
    "c6-hl3": "श्रीशैलम मल्लिकार्जुन स्वामी ज्योतिर्लिंग",
    "filter-north": "उत्तर भारत और राष्ट्रीय",
    "c8-badge": "हिमालयी पावन यात्रा",
    "c8-name-img": "अमरनाथ यात्रा",
    "c8-duration": "7 दिन / 6 रात",
    "c8-title": "अमरनाथ यात्रा और कश्मीर",
    "c8-summary": "माता वैष्णो देवी दर्शन,  श्रीनगर भ्रमण और पवित्र अमरनाथ गुफा के बर्फ लिंग दर्शन की दिव्य हिमालयी यात्रा।",
    "c8-hl1": "वैष्णो देवी मंदिर दर्शन",
    "c8-hl2": "अमरनाथ गुफा वीआईपी हेलीकॉप्टर दर्शन",
    "c8-hl3": "हाउस बोट स्टे और गुलमर्ग टूर",
    "c9-badge": "आध्यात्मिक धरोहर",
    "c9-name-img": "काशी और अयोध्या",
    "c9-duration": "5 दिन / 4 रात",
    "c9-title": "अयोध्या, काशी और गया यात्रा",
    "c9-summary": "अयोध्या राम जन्मभूमि दर्शन, काशी गंगा आरती और गया में पिंडदान पितृ तर्पण की पवित्र पावन यात्रा।",
    "c9-hl1": "काशी विश्वनाथ और गंगा आरती",
    "c9-hl2": "अयोध्या श्री राम मंदिर दर्शन",
    "c9-hl3": "गया विष्णुपद पितृ श्राद्ध कर्म",
    "c10-badge": "हवाई यात्रा पैकेज",
    "c10-name-img": "शिरडी हवाई यात्रा",
    "c10-duration": "2 दिन / 1 रात",
    "c10-title": "शिरडी त्वरित हवाई यात्रा",
    "c10-summary": "चेन्नई से शिरडी तक हवाई मार्ग से श्री साईं बाबा के दर्शन की आरामदायक और त्वरित तीर्थयात्रा।",
    "c10-hl1": "आने-जाने की हवाई टिकटें",
    "c10-hl2": "साईं बाबा समाधि मंदिर वीआईपी दर्शन",
    "c10-hl3": "उत्कृष्ट होटल आवास और वाहन",
    "btn-view-itinerary": "यात्रा विवरण",
    "btn-book-circuit": "यात्रा बुकिंग",
    "sec-senior-sub": "विशेष देखभाल",
    "sec-senior-title": "बुजुर्गों को प्राथमिकता: सुरक्षित यात्रा",
    "sec-senior-desc": "तीर्थयात्रा बुजुर्गों के लिए शारीरिक रूप से थका देने वाली हो सकती है, इसलिए हमारी यात्राएं बहुत धीमी और आरामदायक बनाई जाती हैं।",
    "bubble-slow": "धीमी यात्रा",
    "bubble-wheelchair": "व्हीलचेयर सहायता",
    "bubble-hotel": "मंदिर के पास होटल",
    "bubble-food": "शाकाहारी भोजन",
    "care-f1-title": "वीआईपी दर्शन और व्हीलचेयर सहायता",
    "care-f1-desc": "लंबी कतारों से बचाने के लिए मंदिरों में व्हीलचेयर और त्वरित वीआईपी दर्शन टिकट की व्यवस्था।",
    "care-f2-title": "मंदिर के समीप भूतल (ग्राउंड फ्लोर) कमरे",
    "care-f2-desc": "हमारे होटल मंदिर के प्रवेश द्वारों के समीप होते हैं और हम भूतल कमरे आरक्षित करते हैं।",
    "care-f3-title": "आसान प्रवेश वाली आरामदायक गाड़ियां",
    "care-f3-desc": "बुजुर्गों के लिए आसानी से चढ़ने-उतरने वाली इनोवा जैसी गाड़ियां और अनुभवी ड्राइवर।",
    "care-f4-title": "शुद्ध सात्विक शाकाहारी भोजन",
    "care-f4-desc": "बिना प्याज-लहसुन का भोजन या मधुमेह रोगियों के लिए विशेष आहार की व्यवस्था।",
    "sec-guide-sub": "आध्यात्मिक ज्ञानकोश",
    "sec-guide-title": "मंदिर के नियम और दिशानिर्देश",
    "sec-guide-desc": "दक्षिण भारत के मंदिरों में जाने के नियम, पारंपरिक पहनावा और समय की जानकारी।",
    "tab-hdr-dress": "पहनावा नियम",
    "tab-hdr-timings": "मंदिर का समय",
    "tab-hdr-darshan": "ऑनलाइन टिकट बुकिंग",
    "dress-title": "पारंपरिक परिधान नियम",
    "dress-desc": "दक्षिण भारत के मंदिरों में पारंपरिक शुद्धता का पालन करना अनिवार्य है। नियमों का पालन करें।",
    "dress-l1": "पुरुषों के लिए: धोती (मुंडू) या कुर्ता-पायजामा और ऊपरी अंगवस्त्र (दुपट्टा)। जींस, पैंट और लुंगी ग्यारह द्वार के अंदर वर्जित हैं। केरल के मंदिरों में पुरुष शर्ट नहीं पहन सकते।",
    "dress-l2": "महिलाओं के लिए: साड़ी, हाफ-साड़ी या दुपट्टे के साथ सलवार-कमीज। जींस और छोटे कपड़े वर्जित हैं।",
    "dress-l3": "इलेक्ट्रॉनिक उपकरण: मोबाइल फोन, कैमरा, स्मार्ट वॉच मंदिर परिसर के अंदर प्रतिबंधित हैं।",
    "proto-card-title": "क्या करें और क्या न करें",
    "proto-do-1": "हल्के रंग के सूती (कॉटन) कपड़े पहनें।",
    "proto-do-2": "मंदिर में प्रवेश करने से पहले पैर धोएं।",
    "proto-dont-1": "मंदिर के अंदर फोटो या वीडियो न लें।",
    "proto-dont-2": "चमड़े के सामान (बेल्ट, पर्स) और मोबाइल अंदर न ले जाएं।",
    "time-title": "मंदिरों की दैनिक समय सारिणी",
    "time-desc": "मंदिर सौर चक्र के अनुसार चलते हैं और दोपहर के समय बंद रहते हैं।",
    "time-l1": "सुबह का समय: सामान्यतः सुबह 5:00 से दोपहर 12:00 बजे तक। सुबह 5:30 बजे का विश्वरूप दर्शन अत्यंत शुभ होता है।",
    "time-l2": "दोपहर का विश्राम: दोपहर 12:00 से शाम 4:00 बजे तक मंदिर बंद रहते हैं।",
    "time-l3": "शाम का समय: शाम 4:00 से रात्रि 8:30 बजे तक दर्शन होते हैं।",
    "time-pro-tip": "विशेष सलाह:",
    "time-tip-text": "शाम को मंदिर खुलने से पहले ही यात्री होटल में आराम कर सकें, ऐसी हमारी यात्रा योजना होती है।",
    "th-pooja": "पूजा का नाम",
    "th-time": "समय",
    "th-signif": "महत्व",
    "td-p1": "सुप्रभातम्",
    "td-s1": "मंदिर जगाने की पूजा",
    "td-p2": "उषःकाल पूजा",
    "td-s2": "प्रातःकालीन पूजा",
    "td-p3": "उचितकाल पूजा",
    "td-s3": "दोपहर का भोग",
    "td-p4": "सायं आरती",
    "td-s4": "शाम की महा आरती",
    "td-p5": "अर्धजाम पूजा",
    "td-s5": "रात्रि महा पूजा और पट बंद होना",
    "ticket-title": "ऑनलाइन टिकट बुकिंग दिशानिर्देश",
    "ticket-desc": "लंबी लाइनों से बचने के लिए पहले से ही विशेष दर्शन टिकट बुक करना बेहतर होता है।",
    "ticket-l1": "तिरुपति बालाजी: रु. 300 विशेष दर्शन टिकट 3 महीने पहले जारी होते हैं। आधार कार्ड आवश्यक है।",
    "ticket-l2": "श्रीशैलम, सबरीमाला, गुरुवायूर: आधिकारिक ऑनलाइन पोर्टल के माध्यम से टिकट आरक्षित करा सकते हैं।",
    "ticket-l3": "हमारी मदद: जब आप हमारे साथ बुकिंग करते हैं, तो मंदिर की वेबसाइटों से टिकट हमारी टीम बुक कर देती है।",
    "portal-ttd": "तिरुपति देवस्थानम पोर्टल",
    "portal-srisailam": "श्रीशैलम देवस्थानम",
    "portal-guruvayur": "गुरुवायूर देवस्वम",
    "portal-sabarimala": "सबरीमाला वर्चुअल कतार",
    "portal-booked": "बुक किया गया",
    "sec-test-sub": "भक्तों के अनुभव",
    "sec-test-title": "यात्री क्या कहते हैं?",
    "test-q1": "\"हमने अपने माता-पिता को कुंभकोणम नवग्रह यात्रा पर भेजा था। उनकी सुरक्षा को लेकर बहुत चिंतित थे। लेकिन नगलथ यात्रा सचमुच एक वरदान है! ड्राइवर ने बेटे की तरह देखभाल की। होटल साफ थे।\"",
    "test-auth1": "बेंगलुरु (माता-पिता की यात्रा)",
    "test-q2": "\"शिव पंचभूत यात्रा बिना किसी जल्दबाजी के बहुत आराम से हुई। घुटने के दर्द से पीड़ित मेरे लिए यह धीमी गति बहुत अच्छी थी। वीआईपी टिकट पहले से बुक थे।\"",
    "test-auth2": "चेन्नई (सेवानिवृत्त बैंक प्रबंधक)",
    "test-q3": "\"परिवार के साथ यात्रा करने के लिए सर्वोत्तम संस्था। केरल के मंदिरों के दर्शन किये। कारें साफ थीं। प्याज-लहसुन रहित स्वच्छ भोजन प्रदान किया।\"",
    "test-auth3": "मुंबई (परिवार के साथ यात्रा)",
    "sec-faq-sub": "कोई प्रश्न है?",
    "sec-faq-title": "अक्सर पूछे जाने वाले प्रश्न",
    "faq-q1": "यात्रा मार्ग को कैसे बदला जा सकता है? क्या अन्य मंदिर शामिल कर सकते हैं?",
    "faq-a1": "हाँ, बिल्कुल। हम पूरी तरह से आपकी इच्छा के अनुसार यात्रा मार्ग बनाते हैं। बुकिंग के बाद हमारी टीम बात करके मार्ग तय करेगी।",
    "faq-q2": "शारीरिक रूप से कमजोर बुजुर्गों की मदद कैसे की जाती है?",
    "faq-a2": "बुजुर्गों की सुरक्षा हमारी प्राथमिकता है। हम भूतल कमरे और बड़े मंदिरों में व्हीलचेयर प्रदान करते हैं।",
    "faq-q3": "मंदिरों के वीआईपी दर्शन टिकट क्या आप बुक करते हैं?",
    "faq-a3": "हाँ। तिरुपति, श्रीशैलम जैसे प्रमुख मंदिरों के विशेष प्रवेश टिकट आपकी आईडी की मदद से हमारी टीम बुक करती है।",
    "faq-q4": "यात्रा के दौरान भोजन कैसा होता है?",
    "faq-a4": "हम यात्रियों के लिए केवल साफ शाकाहारी होटलों में ही भोजन की व्यवस्था करते हैं। मधुमेह रोगियों के लिए भी भोजन का ध्यान रखते हैं।",
    "faq-q5": "व्हाट्सएप द्वारा योजना कैसे बनती है?",
    "faq-a5": "फॉर्म भरकर 'व्हाट्सएप पर बात करें' क्लिक करते ही आपकी जानकारी वाला मैसेज तैयार हो जाएगा। उसे हमें भेजने के बाद हमारी टीम बात करेगी।",
    "footer-desc": "दक्षिण भारत के पावन मंदिरों के लिए बहुत धीमी और सुरक्षित आध्यात्मिक तीर्थयात्रा का आयोजन। श्रद्धा और सुविधा हमारा ध्येय।",
    "foot-hdr-circuits": "पवित्र यात्राएं",
    "foot-hdr-resources": "श्रद्धालु संसाधन",
    "foot-hdr-contact": "संपर्क करें",
    "foot-contact-loc": "मायलापुर मंदिर मार्ग, चेन्नई, तमिलनाडु - 600004",
    "footer-copyright": "© 2026 नगलथ ड्रीम वेकेशन्स। सर्वाधिकार सुरक्षित। vihartours.org से प्रेरित।",
    "foot-privacy": "गोपनीयता नीति",
    "foot-terms": "नियम व शर्तें"
  }
};

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileMenu();
  initLanguage(); // Initialise Multi-Language
  initPackagesSelector(); // Package Selection Logic
  initPlannerWizard();
  initCircuitsFilter();
  initTempleTabs();
  initTestimonialsSlider();
  initFaqAccordion();
  initScrollSpy();
});

// --- THEME SWITCHER LOGIC ---
function initTheme() {
  const themeToggle = document.getElementById("theme-toggle");
  const htmlEl = document.documentElement;

  const savedTheme = localStorage.getItem("yatra-theme") || "light";
  htmlEl.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlEl.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", newTheme);
    localStorage.setItem("yatra-theme", newTheme);
    updateThemeIcon(newTheme);
    
    // Refresh modal contents to update dark/light specific fills if open
    const modal = document.getElementById("itinerary-modal");
    if (modal.classList.contains("open")) {
      const activeBtn = document.querySelector(".btn-view-details[data-active-modal='true']");
      if (activeBtn) activeBtn.click();
    }
  });
}

function updateThemeIcon(theme) {
  const themeIcon = document.querySelector("#theme-toggle i");
  if (themeIcon) {
    if (theme === "dark") {
      themeIcon.className = "fa-solid fa-moon";
    } else {
      themeIcon.className = "fa-solid fa-sun";
    }
  }
}

// --- PACKAGES INTERACTIVE WIZARD LINK ---
function initPackagesSelector() {
  document.querySelectorAll(".select-package-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const tier = btn.getAttribute("data-tier");
      const radio = document.querySelector(`input[name="travel-tier"][value="${tier}"]`);
      if (radio) {
        radio.checked = true;
        // Trigger change event to update the planner wizard summary
        radio.dispatchEvent(new Event("change", { bubbles: true }));
      }
    });
  });
}

// --- MULTI-LANGUAGE SYSTEM (i18n) ---
function initLanguage() {
  const langSelectors = document.querySelectorAll(".lang-selector");
  
  // Set default language from localStorage or default 'en'
  const defaultLang = localStorage.getItem("yatra-lang") || "en";
  changeLanguage(defaultLang);

  langSelectors.forEach(select => {
    select.value = defaultLang;
    select.addEventListener("change", (e) => {
      const selectedLang = e.target.value;
      changeLanguage(selectedLang);
    });
  });
}

function changeLanguage(lang) {
  // Loop elements with data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const langDict = translations[lang] || translations.en;
    
    if (langDict[key]) {
      // Inputs and Textarea placeholder translations
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.setAttribute("placeholder", langDict[key]);
      } else {
        el.innerHTML = langDict[key];
      }
    }
  });

  // Keep dropdown selections synced
  document.querySelectorAll(".lang-selector").forEach(select => {
    select.value = lang;
  });

  // Set HTML lang tag
  document.documentElement.setAttribute("lang", lang);
  localStorage.setItem("yatra-lang", lang);

  // If in step 5, update the dynamic planner summary strings
  const activeStep = document.querySelector(".form-step.active");
  if (activeStep && activeStep.getAttribute("data-step") === "5") {
    assembleSummary();
  }
}

// --- MOBILE MENU LOGIC ---
function initMobileMenu() {
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const closeMobileMenu = document.querySelector(".close-mobile-menu");
  const mobileOverlay = document.querySelector(".mobile-nav-overlay");
  const mobileLinks = document.querySelectorAll(".mobile-link, .mobile-btn");

  const toggleMenu = () => mobileOverlay.classList.toggle("open");

  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", toggleMenu);
  if (closeMobileMenu) closeMobileMenu.addEventListener("click", toggleMenu);

  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileOverlay.classList.remove("open");
    });
  });
}

// --- PLANNER WIZARD LOGIC ---
let assembleSummary = () => {}; // Forward declaration for language sync

function initPlannerWizard() {
  const form = document.getElementById("yatra-planner-form");
  const steps = document.querySelectorAll(".form-step");
  const stepperSteps = document.querySelectorAll(".stepper .step");
  const nextButtons = document.querySelectorAll(".btn-next");
  const prevButtons = document.querySelectorAll(".btn-prev");
  const seniorToggle = document.getElementById("senior-citizen-toggle");
  const seniorDetailsBox = document.getElementById("senior-details-box");

  let currentStep = 1;

  // Set default date to 15 days in future
  const travelDateInput = document.getElementById("travel-date");
  if (travelDateInput) {
    const today = new Date();
    today.setDate(today.getDate() + 15);
    const dateString = today.toISOString().split("T")[0];
    travelDateInput.value = dateString;
    travelDateInput.min = new Date().toISOString().split("T")[0];
  }

  seniorToggle.addEventListener("change", (e) => {
    if (e.target.checked) {
      seniorDetailsBox.classList.remove("hidden");
    } else {
      seniorDetailsBox.classList.add("hidden");
    }
  });

  nextButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      if (validateStep(currentStep)) {
        currentStep++;
        updateWizardUI();
      }
    });
  });

  prevButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      currentStep--;
      updateWizardUI();
    });
  });

  stepperSteps.forEach(stepEl => {
    stepEl.addEventListener("click", () => {
      const clickedStep = parseInt(stepEl.getAttribute("data-step"));
      if (clickedStep < currentStep || validateStep(currentStep)) {
        currentStep = clickedStep;
        updateWizardUI();
      }
    });
  });

  function validateStep(step) {
    const activePanel = document.querySelector(`.form-step[data-step="${step}"]`);
    const requiredInputs = activePanel.querySelectorAll("[required]");
    let isValid = true;

    requiredInputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.classList.add("error-border");
      } else {
        input.classList.remove("error-border");
      }
    });

    if (step === 2) {
      const stateCheckboxes = document.querySelectorAll('input[name="target-states"]:checked');
      const containerLabel = document.getElementById("target-state-label");
      if (stateCheckboxes.length === 0) {
        isValid = false;
        if (containerLabel) containerLabel.style.color = "#ff4444";
      } else {
        if (containerLabel) containerLabel.style.color = "";
      }
    }

    return isValid;
  }

  function updateWizardUI() {
    steps.forEach(stepPanel => {
      stepPanel.classList.remove("active");
    });
    document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add("active");

    stepperSteps.forEach(stepHeader => {
      const stepIdx = parseInt(stepHeader.getAttribute("data-step"));
      stepHeader.classList.remove("active", "completed");
      
      if (stepIdx === currentStep) {
        stepHeader.classList.add("active");
      } else if (stepIdx < currentStep) {
        stepHeader.classList.add("completed");
      }
    });

    if (currentStep === 5) {
      assembleSummary();
    }
  }

  // Compile Summary Values (with localized lookups)
  assembleSummary = () => {
    const lang = localStorage.getItem("yatra-lang") || "en";
    const dict = translations[lang] || translations.en;

    // Localized values dictionary
    const localVals = {
      en: {
        "Spiritual Seek & General Yatra": "General Pilgrimage",
        "Remedial Pooja & Parihara": "Remedial & Parihara",
        "Shiva Devotional (Pancha Bhootha)": "Shiva Element Circuit",
        "Murugan Aaru Padai Veedu": "Aaru Padai Veedu",
        "Yes": "Yes",
        "No": "No",
        "Standard": "Standard",
        "Premium": "Premium",
        "Luxury VIP": "Luxury / VIP"
      },
      ta: {
        "Spiritual Seek & General Yatra": "பொதுவான யாத்திரை",
        "Remedial Pooja & Parihara": "பரிகார பூஜை & தர்பணம்",
        "Shiva Devotional (Pancha Bhootha)": "சிவன் பஞ்சபூத ஸ்தலங்கள்",
        "Murugan Aaru Padai Veedu": "அறுபடை வீடு யாத்திரை",
        "Yes": "ஆம்",
        "No": "இல்லை",
        "Standard": "சாதாரண வகுப்பு",
        "Premium": "Premium சிறப்பு வகுப்பு",
        "Luxury VIP": "வி.ஐ.பி சொகுசு வகுப்பு"
      },
      te: {
        "Spiritual Seek & General Yatra": "సాధారణ తీర్థయాత్ర",
        "Remedial Pooja & Parihara": "పరిహార పూజ & తర్పణం",
        "Shiva Devotional (Pancha Bhootha)": "శివ పంచభూత స్థలాలు",
        "Murugan Aaru Padai Veedu": "అరుపడై వీడు యాత్ర",
        "Yes": "అవును",
        "No": "కాదు",
        "Standard": "సాధారణ తరగతి",
        "Premium": "ప్రీమియం తరగతి",
        "Luxury VIP": "లగ్జరీ / వీఐపీ"
      },
      kn: {
        "Spiritual Seek & General Yatra": "ಸಾಮಾನ್ಯ ತೀರ್ಥಯಾತ್ರೆ",
        "Remedial Pooja & Parihara": "ಪರಿಹಾರ ಪೂಜೆ & ತರ್ಪಣ",
        "Shiva Devotional (Pancha Bhootha)": "ಶಿವ ಪಂಚಭೂತ ಸ್ಥಳಗಳು",
        "Murugan Aaru Padai Veedu": "ಅರುಪಡೈ ವೀಡು ಯಾತ್ರೆ",
        "Yes": "ಹೌದು",
        "No": "ಇಲ್ಲ",
        "Standard": "ಸಾಮಾನ್ಯ ದರ್ಜೆ",
        "Premium": "ಪ್ರೀಮಿಯಂ ದರ್ಜೆ",
        "Luxury VIP": "ಲಕ್ಸುರಿ / ವಿ.ಐ.ಪಿ"
      },
      ml: {
        "Spiritual Seek & General Yatra": "സാധാരണ തീർത്ഥാടനം",
        "Remedial Pooja & Parihara": "പരിഹാര പൂജ & തർപ്പണം",
        "Shiva Devotional (Pancha Bhootha)": "ശിവ പഞ്ചഭൂത സ്ഥലങ്ങൾ",
        "Murugan Aaru Padai Veedu": "അറുപടൈ വീട് തീർത്ഥാടനം",
        "Yes": "അതെ",
        "No": "അല്ല",
        "Standard": "സാധാരണ ക്ലാസ്സ്",
        "Premium": "പ്രീമിയം ക്ലാസ്സ്",
        "Luxury VIP": "ലക്ഷ്വറി / വി.ഐ.പി"
      },
      hi: {
        "Spiritual Seek & General Yatra": "सामान्य तीर्थयात्रा",
        "Remedial Pooja & Parihara": "परिहार पूजा और तर्पण",
        "Shiva Devotional (Pancha Bhootha)": "शिव पंचभूत स्थल",
        "Murugan Aaru Padai Veedu": "आरुपदै वीदु यात्रा",
        "Yes": "हाँ",
        "No": "नहीं",
        "Standard": "मानक श्रेणी",
        "Premium": "प्रीमियम श्रेणी",
        "Luxury VIP": "लक्जरी / वीआईपी"
      }
    };

    const localLookup = (val) => {
      if (localVals[lang] && localVals[lang][val]) {
        return localVals[lang][val];
      }
      return val;
    };

    // Purpose
    const purposeEl = document.querySelector('input[name="yatra-purpose"]:checked');
    const purpose = purposeEl ? purposeEl.value : "Spiritual Seek & General Yatra";
    document.getElementById("sum-purpose").textContent = localLookup(purpose);

    // Start
    const startingCity = document.getElementById("starting-city").value;
    document.getElementById("sum-start").textContent = startingCity;

    // Duration
    const duration = document.getElementById("duration").value;
    document.getElementById("sum-duration").textContent = dict[duration] || duration;

    // Date
    const travelDate = document.getElementById("travel-date").value;
    document.getElementById("sum-date").textContent = travelDate;

    // States
    const checkedStates = Array.from(document.querySelectorAll('input[name="target-states"]:checked'))
                               .map(cb => dict[`state-${cb.value === "Tamil Nadu" ? "tn" : cb.value === "Kerala" ? "kl" : cb.value === "Karnataka" ? "ka" : "ap"}`] || cb.value)
                               .join(", ");
    document.getElementById("sum-states").textContent = checkedStates || "None selected";

    // Pilgrims
    const pilgrims = document.getElementById("pilgrim-count").value;
    const pilgrimSuffix = lang === "ta" ? "பயணிகள்" : lang === "te" ? "యాత్రికులు" : lang === "kn" ? "ಯಾತ್ರಿಕರು" : lang === "ml" ? "തീർത്ഥാടകർ" : lang === "hi" ? "यात्री" : "Pilgrim(s)";
    document.getElementById("sum-pilgrims").textContent = `${pilgrims} ${pilgrimSuffix}`;

    // Tier
    const tierEl = document.querySelector('input[name="travel-tier"]:checked');
    const tier = tierEl ? tierEl.value : "Standard";
    document.getElementById("sum-tier").textContent = localLookup(tier);

    // Seniors Care
    const seniorsPresent = seniorToggle.checked;
    if (seniorsPresent) {
      const careOptions = Array.from(document.querySelectorAll('input[name="senior-options"]:checked'))
                               .map(cb => {
                                 const keyMap = {
                                   "Ground floor rooms": "senior-opt-rooms",
                                   "Wheelchair support at temples": "senior-opt-wheelchair",
                                   "Slow paced route with breaks": "senior-opt-breaks",
                                   "Driver support for temple entrance": "senior-opt-helper"
                                 };
                                 return dict[keyMap[cb.value]] || cb.value;
                               })
                               .join(", ");
      document.getElementById("sum-seniors").textContent = `${localLookup("Yes")} (${careOptions || "Standard care"})`;
    } else {
      document.getElementById("sum-seniors").textContent = localLookup("No");
    }

    // Special poojas
    const checkedPoojas = Array.from(document.querySelectorAll('input[name="pooja-requests"]:checked'))
                               .map(cb => {
                                 const keyMap = {
                                   "Special Entry Darshan (VIP Ticket)": "pooja-vip-title",
                                   "Archana & Abhishekam pre-booking": "pooja-arch-title",
                                   "Parihara / Remedy Homas": "pooja-homa-title",
                                   "Rameswaram/Triveni Ancestral Tarpanam": "pooja-ancestral-title"
                                 };
                                 return dict[keyMap[cb.value]] || cb.value;
                               })
                               .join(", ");
    document.getElementById("sum-poojas").textContent = checkedPoojas || "No special rituals";

    // Custom notes
    const notes = document.getElementById("custom-requests").value;
    document.getElementById("sum-notes").textContent = notes.trim() || "No additional requests";
  };

  // --- SUBMISSIONS (WhatsApp & Email) ---
  const btnWhatsapp = document.getElementById("btn-submit-whatsapp");
  const btnEmail = document.getElementById("btn-submit-email");

  btnWhatsapp.addEventListener("click", () => {
    const msg = buildWhatsappMessage();
    const phone = "919942620101";
    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank");
  });

  btnEmail.addEventListener("click", () => {
    const visitorName = document.getElementById("visitor-name").value.trim();
    const visitorPhone = document.getElementById("visitor-phone").value.trim();
    const currentLang = localStorage.getItem("yatra-lang") || "en";

    if (!visitorName || !visitorPhone) {
      const alertMsgs = {
        en: "Please enter your name and phone number to submit.",
        ta: "சமர்ப்பிக்க தயவுசெய்து உங்கள் பெயர் மற்றும் அலைபேசி எண்ணை உள்ளிடவும்.",
        te: "దయచేసి మీ పేరు మరియు మొబైల్ సంఖ్య నమోదు చేయండి.",
        kn: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಮೊಬైಲ್ ಸಂಖ್ಯೆಯನ್ನು ದಾಖಲಿಸಿ.",
        ml: "സമർപ്പിക്കുന്നതിനായി ദയവായി നിങ്ങളുടെ പേരും ഫോൺ നമ്പറും നൽകുക.",
        hi: "कृपया सबमिट करने के लिए अपना नाम और फोन नंबर दर्ज करें।"
      };
      alert(alertMsgs[currentLang] || alertMsgs.en);
      if (!visitorName) document.getElementById("visitor-name").focus();
      else document.getElementById("visitor-phone").focus();
      return;
    }

    const successMsgs = {
      en: `Thank you, ${visitorName}! Your spiritual yatra inquiry has been submitted. Our South India travel coordinator will contact you at ${visitorPhone} shortly.`,
      ta: `நன்றி ${visitorName}! உங்களது ஆன்மீக யாத்திரை கோரிக்கை சமர்ப்பிக்கப்பட்டது. எங்களது பயண ஆலோசகர் உங்களை ${visitorPhone} எண்ணில் விரைவில் தொடர்புகொள்வார்.`,
      te: `ధన్యవాదాలు ${visitorName}! మీ యాత్ర విచారణ అభ్యర్థన సమర్పించబడింది. మా యాత్రా నిపుణులు త్వరలోనే ${visitorPhone} లో మిమ్మల్ని సంప్రదిస్తారు.`,
      kn: `ಧನ್ಯವಾದಗಳು ${visitorName}! ನಿಮ್ಮ ಯಾತ್ರಾ ವಿಚಾರಣಾ ವಿನಂತಿ ಸಲ್ಲಿಕೆಯಾಗಿದೆ. ನಮ್ಮ ಯಾತ್ರಾ ಸಂಯೋಜಕರು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ${visitorPhone} ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಲಿದ್ದಾರೆ.`,
      ml: `നന്ദി, ${visitorName}! നിങ്ങളുടെ തീർത്ഥാടന യാത്രാ അന്വേഷണം വിജയകരമായി സമർപ്പിച്ചു. ഞങ്ങളുടെ പ്രതിനിധി ഉടൻ തന്നെ ${visitorPhone} നമ്പറിൽ ബന്ധപ്പെടും.`,
      hi: `धन्यवाद, ${visitorName}! आपकी आध्यात्मिक यात्रा पूछताछ जमा कर दी गई है। हमारे यात्रा समन्वयक शीघ्र ही आपसे ${visitorPhone} पर संपर्क करेंगे।`
    };
    alert(successMsgs[currentLang] || successMsgs.en);
    
    currentStep = 1;
    form.reset();
    seniorDetailsBox.classList.add("hidden");
    updateWizardUI();
  });

  function buildWhatsappMessage() {
    const purpose = document.getElementById("sum-purpose").textContent;
    const start = document.getElementById("sum-start").textContent;
    const duration = document.getElementById("sum-duration").textContent;
    const date = document.getElementById("sum-date").textContent;
    const states = document.getElementById("sum-states").textContent;
    const pilgrims = document.getElementById("sum-pilgrims").textContent;
    const tier = document.getElementById("sum-tier").textContent;
    const seniors = document.getElementById("sum-seniors").textContent;
    const poojas = document.getElementById("sum-poojas").textContent;
    const notes = document.getElementById("sum-notes").textContent;

    const currentLang = localStorage.getItem("yatra-lang") || "en";
    
    const templates = {
      en: `Hello Nagalath Yatra! I am planning a South Indian Pilgrimage. Here are my selected preferences:

🚩 Yatra Focus: ${purpose}
📍 Starting City: ${start}
⏳ Duration: ${duration}
📅 Travel Date: ${date}
🗺️ States Covered: ${states}
👥 Group Size: ${pilgrims}
🏨 Comfort Tier: ${tier}
👵 Senior Priority Care: ${seniors}
🌸 Special Rituals: ${poojas}
📝 Special Notes: ${notes}

Please check availability and guide us on custom itinerary options. Thanks!`,
      
      ta: `வணக்கம் நகலத் யாத்ரா! நான் ஒரு தென்னிந்திய ஆன்மீக யாத்திரையை திட்டமிடுகிறேன். எனது விருப்பங்கள் இதோ:

🚩 யாத்திரை நோக்கம்: ${purpose}
📍 புறப்படும் இடம்: ${start}
⏳ காலம்: ${duration}
📅 யாத்திரை தேதி: ${date}
🗺️ மாநிலங்கள்: ${states}
👥 யாத்ரீகர்கள்: ${pilgrims}
🏨 தங்கும் வசதி வகுப்பு: ${tier}
👵 முதியோர் சிறப்பு கவனிப்பு: ${seniors}
🌸 சிறப்பு பூஜைகள்: ${poojas}
📝 சிறப்புக் குறிப்புகள்: ${notes}

தயவுசெய்து முன்பதிவு விவரங்களையும் பயணத்திட்டத்தையும் எங்களுக்குத் தெரிவிக்கவும். நன்றி!`,
      
      te: `నమస్కారం నగలత్ యాత్ర! నేను దక్షిణ భారత ఆలయాల యాత్రను ప్లాన్ చేస్తున్నాను. నా ప్రాధాన్యతలు ఇవిగో:

🚩 యాత్ర ఉద్దేశం: ${purpose}
📍 ప్రారంభ నగరం: ${start}
⏳ యాత్రా వ్యవధి: ${duration}
📅 ప్రయాణ తేదీ: ${date}
🗺️ కవర్ చేయవలసిన రాష్ట్రాలు: ${states}
👥 యాత్రికుల సంఖ్య: ${pilgrims}
🏨 ప్రయాణ సౌకర్యాలు: ${tier}
👵 వృద్ధుల సహాయం: ${seniors}
🌸 ప్రత్యేక పూజలు: ${poojas}
📝 ప్రత్యేక గమనికలు: ${notes}

దయచేసి అందుబాటును తనిఖీ చేసి, కస్టమ్ యాత్రా ప్రణాళికను పంపండి. ధన్యవాదాలు!`,

      kn: `ನಮಸ್ಕಾರ ನಗಲತ್ ಯಾತ್ರಾ! ನಾನು ದಕ್ಷಿಣ ಭಾರತದ ದೇವಸ್ಥಾನಗಳ ಪ್ರವಾಸವನ್ನು ಯೋಜಿಸುತ್ತಿದ್ದೇನೆ. ನನ್ನ ಆಯ್ಕೆಗಳು ಹೀಗಿವೆ:

🚩 ಯಾತ್ರೆಯ ಉದ್ದೇಶ: ${purpose}
📍 ಪ್ರಾರಂಭದ ನಗರ: ${start}
⏳ ಯಾತ್ರೆಯ ಅವಧಿ: ${duration}
📅 ಪ್ರಯಾಣದ ದಿನಾಂಕ: ${date}
🗺️ ಭೇಟಿ ನೀಡುವ ರಾಜ್ಯಗಳು: ${states}
👥 ಯಾತ್ರಿಕರ ಸಂಖ್ಯೆ: ${pilgrims}
🏨 ಪ್ರಯಾಣ ಸೌಕರ್ಯಗಳು: ${tier}
👵 ಹಿರिय ನಾಗರಿಕರ ಸಹಾಯ: ${seniors}
🌸 ವಿಶೇಷ ಪೂಜೆಗಳು: ${poojas}
📝 ವಿಶೇಷ ಗಿರಣಿಗಳು: ${notes}

ದಯವಿಟ್ಟು ಲಭ್ಯತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಪ್ರವಾಸದ ಯೋಜನೆಯನ್ನು ಕಳುಹಿಸಿಕೊಡಿ. ಧನ್ಯವಾದಗಳು!`,

      ml: `ഹലോ നഗലത് യാത്ര! ഞാൻ ഒരു ദക്ഷിണേന്ത്യൻ ക്ഷേത്ര ദർശനം പ്ലാൻ ചെയ്യുകയാണ്. എന്റെ യാത്രാ വിവരങ്ങൾ താഴെ നൽകുന്നു:

🚩 യാത്രയുടെ ലക്ഷ്യം: ${purpose}
📍 തുടങ്ങുന്ന സ്ഥലം: ${start}
⏳ യാത്രാ കാലാവധി: ${duration}
📅 യാത്രാ തീയതി: ${date}
🗺️ ഉൾപ്പെടുന്ന സംസ്ഥാനങ്ങൾ: ${states}
👥 തീർത്ഥാടകരുടെ എണ്ണം: ${pilgrims}
🏨 യാത്രാ ക്ലാസ്സ്: ${tier}
👵 മുതിർന്നവരുടെ സഹായം: ${seniors}
🌸 ആവശ്യപ്പെട്ട പൂജകൾ: ${poojas}
📝 പ്രത്യേക നിർദ്ദേശങ്ങൾ: ${notes}

ദയവായി യാത്രാവിവരങ്ങളും ലഭ്യതയും അറിയിക്കുക. നന്ദി!`,

      hi: `नमस्ते नगलथ यात्रा! मैं दक्षिण भारतीय तीर्थयात्रा की योजना बना रहा हूँ। मेरे द्वारा चुने गए विकल्प इस प्रकार हैं:

🚩 यात्रा का उद्देश्य: ${purpose}
📍 शुरुआती शहर: ${start}
⏳ यात्रा की अवधि: ${duration}
📅 प्रस्थान तिथि: ${date}
🗺️ कवर किए जाने वाले राज्य: ${states}
👥 यात्रियों की संख्या: ${pilgrims}
🏨 यात्रा की श्रेणी: ${tier}
👵 वरिष्ठ नागरिक सहायता: ${seniors}
🌸 विशेष पूजाएं: ${poojas}
📝 विशेष टिप्पणियाँ: ${notes}

कृपया उपलब्धता की जांच करें और कस्टम यात्रा मार्ग के बारे में मार्गदर्शन करें। धन्यवाद!`
    };
    
    return templates[currentLang] || templates.en;
  }

  // --- CONNECT CIRCUIT ACTIONS TO PLANNER ---
  window.triggerCircuitInquiry = function(circuitName) {
    let radioPurpose = "Spiritual Seek & General Yatra";
    if (circuitName.includes("Shiva") || circuitName.includes("पंचभूत") || circuitName.includes("శివ") || circuitName.includes("ಶಿವ") || circuitName.includes("சிவன்")) {
      radioPurpose = "Shiva Devotional (Pancha Bhootha)";
    } else if (circuitName.includes("Murugan") || circuitName.includes("आरुपदै") || circuitName.includes("అరుపడై") || circuitName.includes("ಅರುಪಡೈ") || circuitName.includes("அறுபடை")) {
      radioPurpose = "Murugan Aaru Padai Veedu";
    } else if (circuitName.includes("Navagraha") || circuitName.includes("नवग्रह") || circuitName.includes("నవగ్రహ") || circuitName.includes("ನವಗ್ರಹ") || circuitName.includes("நவக்கிரக")) {
      radioPurpose = "Remedial Pooja & Parihara";
    }
    
    const targetRadio = document.querySelector(`input[name="yatra-purpose"][value="${radioPurpose}"]`);
    if (targetRadio) targetRadio.checked = true;

    // Check target states
    let targetStates = ["Tamil Nadu"];
    if (circuitName.includes("Shiva") || circuitName.includes("Shivalaya") || circuitName.includes("சிவன்")) {
      targetStates = ["Tamil Nadu", "Andhra Pradesh"];
    } else if (circuitName.includes("Kerala") || circuitName.includes("കേരള") || circuitName.includes("केरल") || circuitName.includes("కేరళ")) {
      targetStates = ["Kerala"];
    } else if (circuitName.includes("Karnataka") || circuitName.includes("ಕರ್ನಾಟಕ") || circuitName.includes("कर्नाटक") || circuitName.includes("కర్ణాటక")) {
      targetStates = ["Karnataka"];
    } else if (circuitName.includes("Tirupati") || circuitName.includes("Andhra") || circuitName.includes("తరుపతి") || circuitName.includes("ಆಂಧ್ರ")) {
      targetStates = ["Andhra Pradesh"];
    }

    document.querySelectorAll('input[name="target-states"]').forEach(cb => {
      cb.checked = targetStates.includes(cb.value);
    });

    // Set duration
    let targetDuration = "5 to 7 Days";
    if (circuitName.includes("Shiva") || circuitName.includes("சிவன்")) {
      targetDuration = "7 to 10 Days";
    } else if (circuitName.includes("Navagraha") || circuitName.includes("நவக்கிரக")) {
      targetDuration = "3 to 5 Days";
    }
    
    const durationSelect = document.getElementById("duration");
    if (durationSelect) durationSelect.value = targetDuration;

    currentStep = 2;
    updateWizardUI();
    document.getElementById("planner").scrollIntoView({ behavior: "smooth" });
  };
}

// --- CIRCUITS FILTER AND MODALS LOGIC ---
function initCircuitsFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const circuitCards = document.querySelectorAll(".circuit-card");
  const modal = document.getElementById("itinerary-modal");
  const closeModal = document.querySelector(".close-modal");
  const placeholder = document.getElementById("modal-content-placeholder");
  const bookBtns = document.querySelectorAll(".btn-inquire-circuit");
  const viewBtns = document.querySelectorAll(".btn-view-details");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterVal = btn.getAttribute("data-filter");

      circuitCards.forEach(card => {
        const regions = card.getAttribute("data-region");
        if (filterVal === "all" || regions.includes(filterVal)) {
          card.classList.remove("hidden");
          card.style.animation = "fadeIn 0.4s ease forwards";
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  viewBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Mark active trigger for re-rendering during theme changes
      viewBtns.forEach(b => b.removeAttribute("data-active-modal"));
      btn.setAttribute("data-active-modal", "true");

      const circuitKey = btn.getAttribute("data-circuit");
      const currentLang = localStorage.getItem("yatra-lang") || "en";
      
      // Fallback to English if translation is missing
      const circuitsLangData = circuitsItineraries[currentLang] || circuitsItineraries.en;
      const data = circuitsLangData[circuitKey] || circuitsItineraries.en[circuitKey];
      
      if (data) {
        renderModalItinerary(data);
        modal.classList.add("open");
        document.body.style.overflow = "hidden";
      }
    });
  });

  bookBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const circuitName = btn.getAttribute("data-circuit-name");
      if (window.triggerCircuitInquiry) {
        window.triggerCircuitInquiry(circuitName);
      }
    });
  });

  const closeFn = () => {
    modal.classList.remove("open");
    document.body.style.overflow = "";
    viewBtns.forEach(b => b.removeAttribute("data-active-modal"));
  };

  if (closeModal) closeModal.addEventListener("click", closeFn);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeFn();
    });
  }

  function renderModalItinerary(data) {
    let daysHTML = "";
    data.days.forEach(d => {
      daysHTML += `
        <div class="day-block">
          <h4>${d.day}: ${d.title}</h4>
          <p>${d.desc}</p>
        </div>
      `;
    });

    const lang = localStorage.getItem("yatra-lang") || "en";
    const closeBtnTxt = lang === "ta" ? "மூடுக" : lang === "te" ? "మూసివేయి" : lang === "kn" ? "ಮುಚ್ಚಿ" : lang === "ml" ? "അടയ്ക്കുക" : lang === "hi" ? "बंद करें" : "Close";
    const chooseRouteTxt = lang === "ta" ? "இந்த வழியைத் தேர்ந்தெடு" : lang === "te" ? "ఈ మార్గాన్ని ఎంచుకోండి" : lang === "kn" ? "ಈ ಮಾರ್ಗವನ್ನು ಆರಿಸಿ" : lang === "ml" ? "ഈ വഴി തിരഞ്ഞെടുക്കുക" : lang === "hi" ? "यह मार्ग चुनें" : "Choose This Route";
    const durationTxt = lang === "ta" ? "காலம்" : lang === "te" ? "వ్యవధి" : lang === "kn" ? "ಅವಧಿ" : lang === "ml" ? "കാലാവധി" : lang === "hi" ? "अवधि" : "Duration";
    const coveringTxt = lang === "ta" ? "மாநிலங்கள்" : lang === "te" ? "రాష్ట్రాలు" : lang === "kn" ? "ರಾಜ್ಯಗಳು" : lang === "ml" ? "ഉൾപ്പെടുന്നവ" : lang === "hi" ? "कवर राज्य" : "Covering";

    const downloadPdfTxt = lang === "ta" ? "PDF பதிவிறக்கம்" : lang === "te" ? "PDF డౌన్‌లోడ్" : lang === "kn" ? "PDF ಡೌನ್‌ಲೋಡ್" : lang === "ml" ? "PDF ഡൗൺലോഡ്" : lang === "hi" ? "पीडीएफ डाउनलोड" : "Download PDF Itinerary";
    
    let pdfBtnHTML = "";
    if (data.pdf) {
      pdfBtnHTML = `
        <a href="${data.pdf}" target="_blank" class="btn btn-pdf" style="text-decoration: none; display: inline-flex; align-items: center; gap: 8px; justify-content: center;">
          <i class="fa-solid fa-file-pdf"></i> ${downloadPdfTxt}
        </a>
      `;
    }

    placeholder.innerHTML = `
      <div class="modal-itinerary-header">
        <h2>${data.title}</h2>
        <div class="modal-meta">
          <span><i class="fa-regular fa-clock"></i> ${durationTxt}: ${data.duration}</span>
          <span><i class="fa-solid fa-map-location-dot"></i> ${coveringTxt}: ${data.states}</span>
        </div>
      </div>
      <div class="modal-itinerary-days">
        ${daysHTML}
      </div>
      <div class="modal-footer-cta">
        <button class="btn btn-outline btn-close-itinerary">${closeBtnTxt}</button>
        ${pdfBtnHTML}
        <button class="btn btn-primary btn-choose-itinerary">${chooseRouteTxt}</button>
      </div>
    `;

    // Bind footer triggers
    placeholder.querySelector(".btn-close-itinerary").addEventListener("click", closeFn);
    placeholder.querySelector(".btn-choose-itinerary").addEventListener("click", () => {
      closeFn();
      window.triggerCircuitInquiry(data.title);
    });
  }
}

// --- TEMPLE INSIGHTS TABS LOGIC ---
function initTempleTabs() {
  const tabsHeaders = document.querySelectorAll(".tab-header-btn");
  const tabPanes = document.querySelectorAll(".tab-pane");

  tabsHeaders.forEach(btn => {
    btn.addEventListener("click", () => {
      tabsHeaders.forEach(h => h.classList.remove("active"));
      btn.classList.add("active");

      const targetId = `tab-${btn.getAttribute("data-tab")}`;
      tabPanes.forEach(pane => {
        pane.classList.remove("active");
        if (pane.id === targetId) {
          pane.classList.add("active");
        }
      });
    });
  });
}

// --- TESTIMONIALS SLIDER LOGIC ---
function initTestimonialsSlider() {
  const slides = document.querySelectorAll(".testimonial-slide");
  const dots = document.querySelectorAll(".slider-dots .dot");
  const prevArrow = document.querySelector(".prev-arrow");
  const nextArrow = document.querySelector(".next-arrow");

  if (slides.length === 0) return;

  let activeIdx = 0;
  let autoTimer = null;

  const showSlide = (idx) => {
    slides.forEach(s => s.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));

    activeIdx = (idx + slides.length) % slides.length;
    slides[activeIdx].classList.add("active");
    if (dots[activeIdx]) dots[activeIdx].classList.add("active");
  };

  const nextSlide = () => showSlide(activeIdx + 1);
  const prevSlide = () => showSlide(activeIdx - 1);

  const startTimer = () => {
    autoTimer = setInterval(nextSlide, 7000);
  };

  const resetTimer = () => {
    clearInterval(autoTimer);
    startTimer();
  };

  if (nextArrow) {
    nextArrow.addEventListener("click", () => {
      nextSlide();
      resetTimer();
    });
  }

  if (prevArrow) {
    prevArrow.addEventListener("click", () => {
      prevSlide();
      resetTimer();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.getAttribute("data-index"));
      showSlide(idx);
      resetTimer();
    });
  });

  startTimer();
}

// --- FAQ ACCORDION LOGIC ---
function initFaqAccordion() {
  const headers = document.querySelectorAll(".accordion-header");

  headers.forEach(header => {
    header.addEventListener("click", () => {
      const isExpanded = header.getAttribute("aria-expanded") === "true";
      
      headers.forEach(h => {
        h.setAttribute("aria-expanded", "false");
      });

      if (!isExpanded) {
        header.setAttribute("aria-expanded", "true");
      }
    });
  });
}

// --- SCROLL SPY & HEADER GLOW ---
function initScrollSpy() {
  const header = document.querySelector(".main-header");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY;

    if (header) {
      if (scrollPos > 50) {
        header.style.boxShadow = "var(--box-shadow)";
        header.style.backgroundColor = "var(--glass-bg)";
      } else {
        header.style.boxShadow = "none";
        header.style.backgroundColor = "var(--glass-bg)";
      }
    }

    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  });
}
