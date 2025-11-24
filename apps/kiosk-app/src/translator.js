// Basic translation functionality
class Translator {
  constructor() {
    // Initialize translation resources
    this.translations = {
      'en': {
        'File a Complaint': 'File a Complaint',
        'Emergency Call': 'Emergency Call',
        'Translation Service': 'Translation Service',
        'Area Guidance': 'Area Guidance'
      },
      'ta': {
        'File a Complaint': 'புகார் அளிக்க',
        'Emergency Call': 'அவசர அழைப்பு',
        'Translation Service': 'மொழிபெயர்ப்பு சேவை',
        'Area Guidance': 'பகுதி வழிகாட்டி'
      }
    };
  }
  
  translate(text, language) {
    if (!language || !this.translations[language]) {
      return text;
    }
    
    return this.translations[language][text] || text;
  }
}

module.exports = new Translator();
