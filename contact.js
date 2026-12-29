const contactPhoneNumber = '0703889182';
const contactDigits = contactPhoneNumber.replace(/\D/g, '');
const whatsappNumber = contactDigits.startsWith('225') ? contactDigits : `225${contactDigits}`;
const contactMessage = 'Bonjour Home Security, je souhaite obtenir des informations sur vos solutions.';
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(contactMessage)}`;

document.querySelectorAll('#navWhatsapp, #contactWhatsapp').forEach(link => {
  link.href = whatsappUrl;
});

const phoneLink = document.getElementById('contactCall');
if (phoneLink) phoneLink.href = `tel:${contactDigits}`;

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
