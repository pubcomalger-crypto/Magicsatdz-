// Configuration des informations personnelles

const profileConfig = {
    // Informations de base


    name: "Magicsatdz",
    bio: "mrahba bikoum",
    profileImage: "https://scontent.falg7-5.fna.fbcdn.net/v/t39.30808-1/577620792_1605110954003895_6488080037475517716_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=104&ccb=1-7&_nc_sid=2d3e12&_nc_eui2=AeG-VZlDzBP9abGpBDmnQo1orVA6fm3NIwOtUDp-bc0jA0l0sUH03xqbRxcsNXdI4Km7EMIeyJ6nrhuMkZLSdRVP&_nc_ohc=2BkTVzUTX6oQ7kNvwG2O0UE&_nc_oc=Adl9h63d1ebSyrDZrfgeqIjbDJndPFBIHOASJZKXn3QQze4NDpUcOk94ObSHWRR7reA&_nc_zt=24&_nc_ht=scontent.falg7-5.fna&_nc_gid=apefkPtdTcMFJlT0bXsboQ&oh=00_Aflt52vMF-2NJs0zdFaSDr9UyeEFr_pmM4251yfG6teP3A&oe=6959B267",
    





    // Réseaux sociaux
    socialLinks: {
        facebook: "https://www.facebook.com/profile.php?id=100035150181867",
        instagram: "https://www.instagram.com/mag.cpromarket?igsh=N3JhZ2d0aG9sNTVy",
        tiktok: "https://vm.tiktok.com/ZSHKuaGBGuJXA-GE5rB/",
        whatsapp: "+213550501700",
        telegram: "+213 562 33 14 08",
        linkedin: "daisyparkhouse",
        snapchat: "https://www.snapchat.com/@sheikh_tidiane?sender_web_id=792b2a4d-05d3-4e8f-a5e0-1aeb89eba722&device_type=desktop&is_copy_url=true",
        email: "pubcom.alger@gmail.com",
        website: "https://www.youtube.com/",
        maps: "https://maps.app.goo.gl/tEJYPH3CcWPSyRfh8?g_st=aw",
        phone: "0550501700"
    },
    






    // Activation des icônes (mettre true pour afficher, false pour masquer)
    enabledIcons: {
        facebook: true,      // Afficher Facebook
        instagram: true,     // Afficher Instagram
        tiktok: true,        // Afficher TikTok
        whatsapp: true,      // Afficher WhatsApp
        telegram: false,      // Afficher Telegram
        linkedin: false,     // Afficher LinkedIn (mettre true pour l'activer)
        website: false,       // Afficher Site Web
        maps: true,          // Afficher Maps
        phone: true,         // Afficher Téléphone
        snapchat: false,      // Afficher Snapchat
        email: false,         // Afficher Email
    },
    
};



























// Ne pas modifier ci-dessous
if (typeof module !== 'undefined' && module.exports) {
    module.exports = profileConfig;
} else {
    window.profileConfig = profileConfig;
}

