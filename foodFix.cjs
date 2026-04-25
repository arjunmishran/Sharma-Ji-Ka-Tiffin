const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const dietWords = `
const translateFood = (text: string, lang: string) => {
  if (lang === 'English') return text;
  
  const dict: Record<string, Record<string, string>> = {
    'Aloo Paratha, Fresh Curd, Masala Lassi': {
      'हिन्दी': 'आलू पराठा, ताज़ा दही, मसाला लस्सी',
      'தமிழ்': 'ஆலு பரோட்டா, தயிர், மசாலா லஸ்ஸி',
      'తెలుగు': 'ఆలూ పరాఠా, పెరుగు, మసాలా లస్సీ'
    },
    'Rajma Masala, Jeera Rice, Tawa Roti, Cucumber Salad': {
      'हिन्दी': 'राजमा मसाला, जीरा राइस, तवा रोटी, खीरा सलाद',
      'தமிழ்': 'ராஜ்மா மசாலா, சீரக சாதம், தவா ரொட்டி, வெள்ளரி சாலட்'
    },
    'Dal Makhani, Mix Veg, Roti, Rice, Fresh Fruit': {
      'हिन्दी': 'दाल मखनी, मिक्स वेज, रोटी, चावल, ताजे फल'
    },
    'Poha with Sev, Green Chutney, Lemonade': {
      'हिन्दी': 'पोहा सेव के साथ, हरी चटनी, नींबू पानी'
    },
    'Kadhi Pakora, Steamed Rice, Roti, Mint Papad': {
      'हिन्दी': 'कढ़ी पकोड़ा, चावल, रोटी, पुदीना पापड़'
    },
    'Paneer Butter Masala, Dal Tadka, Naan, Rice': {
      'हिन्दी': 'पनीर बटर मसाला, दाल तड़का, नान, चावल'
    },
    'Upma with Coconut Chutney, Sambar': {
      'हिन्दी': 'उपमा, नारियल की चटनी, सांभर'
    },
    'Chole Bhature, Onion Salad, Boondi Raita': {
      'हिन्दी': 'छोले भटूरे, प्याज का सलाद, बूंदी रायता'
    },
    'Lauki Sabzi, Jeera Aloo, Roti, Pulao': {
      'हिन्दी': 'लौकी की सब्जी, जीरा आलू, रोटी, पुलाव'
    },
    'Idli, Sambar, Cold Coffee': {
      'हिन्दी': 'इडली, सांभर, कोल्ड कॉफी'
    },
    'Palak Paneer, Roti, Rice, Buttermilk': {
      'हिन्दी': 'पालक पनीर, रोटी, चावल, छाछ'
    },
    'Tinda Masala, Dal Fry, Roti, Kheer': {
      'हिन्दी': 'टिंडा मसाला, दाल फ्राई, रोटी, खीर'
    },
    'Mix Veg Paratha, White Butter, Sweet Curd': {
      'हिन्दी': 'मिक्स वेज पराठा, सफेद मक्खन, मीठा दही'
    },
    'Veg Biryani, Salan, Mix Raita': {
      'हिन्दी': 'वेज बिरयानी, सालन, मिक्स रायता'
    },
    'Shahi Paneer, Garlic Naan, Rice, Ice Cream': {
      'हिन्दी': 'शाही पनीर, गार्लिक नान, चावल, आइसक्रीम'
    },
    'Puri Bhaji, Jalebi': {
      'हिन्दी': 'पूरी भाजी, जलेबी'
    },
    'Matar Paneer, Roti, Rice, Kachumber Salad': {
      'हिन्दी': 'मटर पनीर, रोटी, चावल, कचुम्बर सलाद'
    },
    'Dum Aloo, Dal Tadka, Lachha Paratha, Rice': {
      'हिन्दी': 'दम आलू, दाल तड़का, लच्छा पराठा, चावल'
    },
    'Masala Dosa, Sambar, 2 Chutneys': {
      'हिन्दी': 'मसाला डोसा, सांभर, 2 चटनियां'
    },
    'Special Thali (3 Sabzi, Dal, Rice, Sweet)': {
      'हिन्दी': 'स्पेशल थाली (3 सब्जी, दाल, चावल, मिठाई)'
    },
    'Light Khichdi, Kadhi, Papad, Mango Pickle': {
      'हिन्दी': 'हल्की खिचड़ी, कढ़ी, पापड़, आम का अचार'
    },
    'Methi Paratha, Hot Chai, Garlic Pickle': {
      'हिन्दी': 'मेथी पराठा, गरम चाय, लहसुन का अचार'
    },
    'Sarson Ka Saag, Makki Roti, Gur (Jaggery)': {
      'हिन्दी': 'सरसों का साग, मक्के की रोटी, गुड़'
    },
    'Dal Makhani, Mix Veg, Roti, Rice, Gajar Halwa': {
      'हिन्दी': 'दाल मखनी, मिक्स वेज, रोटी, चावल, गाजर का हलवा'
    },
    'Poha with Sev, Green Chutney, Hot Coffee': {
      'हिन्दी': 'पोहा सेव के साथ, हरी चटनी, गरम कॉफी'
    },
    'Rajma, Steamed Rice, Roti, Roasted Papad': {
      'हिन्दी': 'राजमा, चावल, रोटी, भूना पापड़'
    },
    'Malai Kofta, Jeera Aloo, Roti, Pulao': {
      'हिन्दी': 'मलाई कोफ्ता, जीरा आलू, रोटी, पुलाव'
    },
    'Upma with Coconut Chutney, Hot Sambar': {
      'हिन्दी': 'उपमा, नारियल की चटनी, गरम सांभर'
    },
    'Idli, Sambar, Filter Coffee': {
      'हिन्दी': 'इडली, सांभर, फिल्टर कॉफी'
    },
    'Palak Paneer, Roti, Rice, Tomato Soup': {
      'हिन्दी': 'पालक पनीर, रोटी, चावल, टमाटर सूप'
    },
    'Bhindi Masala, Dal Fry, Roti, Hot Brownie': {
      'हिन्दी': 'भिंडी मसाला, दाल फ्राई, रोटी, गरम ब्राउनी'
    },
    'Aloo Gobhi Paratha, White Butter, Hot Chai': {
      'हिन्दी': 'आलू गोभी पराठा, सफेद मक्खन, गरम चाय'
    },
    'Veg Biryani, Salan, Onion Raita': {
      'हिन्दी': 'वेज बिरयानी, सालन, प्याज का रायता'
    },
    'Shahi Paneer, Garlic Naan, Rice, Hot Jalebi': {
      'हिन्दी': 'शाही पनीर, गार्लिक नान, चावल, गरम जलेबी'
    },
    'Puri Bhaji, Moong Dal Halwa': {
      'हिन्दी': 'पूरी भाजी, मूंग दाल हलवा'
    },
    'Matar Paneer, Roti, Rice, Salad': {
      'हिन्दी': 'मटर पनीर, रोटी, चावल, सलाद'
    },
    'Dum Aloo, Dal Bukhara, Lachha Paratha, Rice': {
      'हिन्दी': 'दम आलू, दाल बुखारा, लच्छा पराठा, चावल'
    },
    'Masala Dosa, Sambar, Tomato Chutney': {
      'हिन्दी': 'मसाला डोसा, सांभर, टमाटर की चटनी'
    },
    'Light Khichdi, Tomato Soup, Papad, Mix Pickle': {
      'हिन्दी': 'हल्की खिचड़ी, टमाटर सूप, पापड़, मिक्स अचार'
    }
  };
  return dict[text]?.[lang] || text;
};
`;

code = code.replace("const App = () => {", dietWords + "\nconst App = () => {");
code = code.replace(/>\{day\.breakfast\}<\/p>/g, '>{translateFood(day.breakfast, activeLang)}</p>');
code = code.replace(/>\{day\.lunch\}<\/p>/g, '>{translateFood(day.lunch, activeLang)}</p>');
code = code.replace(/>\{day\.dinner\}<\/p>/g, '>{translateFood(day.dinner, activeLang)}</p>');

fs.writeFileSync('src/App.tsx', code);
