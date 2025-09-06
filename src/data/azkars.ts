export interface Azkar {
  id: number;
  arabic: string;
  transliteration: string;
  translation: string;
  benefits: string;
  repetition?: number;
}

export interface AzkarCollection {
  morning: Azkar[];
  evening: Azkar[];
}

export const azkarsData: AzkarCollection = {
  morning: [
    {
      id: 1,
      arabic: "أَصْـبَحْنا وَأَصْـبَحَ الْمُـلْكُ لله وَالْحَمْدُ لله، لا إلهَ إلاّ اللّهُ وَحْدَهُ لا شَريكَ لَهُ، لَهُ الْمُـلْكُ وَلَهُ الْحَمْـدُ وَهُوَ على كُلّ شَيْءٍ قَدير",
      transliteration: "Asbahnaa wa-asbahal-mulku lillahi walhamdu lillah, laa ilaaha illal-laahu wahdahu laa shareeka lah, lahul-mulku walahul-hamd, wahuwa 'alaa kulli shay'in qadeer.",
      translation: "We have reached the morning and at this very time unto Allah belongs all sovereignty, and all praise is for Allah. None has the right to be worshipped except Allah, alone, without partner, to Him belongs all sovereignty and praise and He is over all things omnipotent.",
      benefits: "This dhikr acknowledges Allah's sovereignty and helps start the day with gratitude and remembrance of Allah's greatness.",
      repetition: 1
    },
    {
      id: 2,
      arabic: "اللّهُـمَّ بِكَ أَصْـبَحْنا وَبِكَ أَمْسَـينا، وَبِكَ نَحْـيا وَبِكَ نَمُـوتُ وَإِلَـيْكَ النُّـشُور",
      transliteration: "Allaahumma bika asbahnaa, wa bika amsaynaa, wa bika nahyaa, wa bika namootu wa ilayka an-nushoor.",
      translation: "O Allah, by Your leave we have reached the morning and by Your leave we have reached the evening, by Your leave we live and die and unto You is our resurrection.",
      benefits: "This supplication acknowledges our complete dependence on Allah for all aspects of life and death, fostering humility and trust.",
      repetition: 1
    },
    {
      id: 3,
      arabic: "اللّهُـمَّ أَنْتَ رَبِّـي لا إِلهَ إِلاّ أَنْتَ، خَلَقْتَنـي وَأَنا عَبْـدُك، وَأَنا عَلى عَهْـدِكَ وَوَعْـدِكَ ما استَـطَعْـت",
      transliteration: "Allaahumma anta Rabbee laa ilaaha illaa ant, khalaqtanee wa anaa 'abduk, wa anaa 'alaa 'ahdika wa wa'dika mas-tata't.",
      translation: "O Allah, You are my Lord, none has the right to be worshipped except You, You created me and I am Your servant and I abide to Your covenant and promise as best I can.",
      benefits: "This is part of Sayyid al-Istighfar (the best form of seeking forgiveness). It's a comprehensive acknowledgment of Allah's lordship and our servitude.",
      repetition: 1
    },
    {
      id: 4,
      arabic: "بِسْـمِ اللهِ الذي لا يَضُـرُّ مَعَ اسمِـهِ شَيءٌ في الأرْضِ وَلا في السّمـاءِ وَهـوَ السّمـيعُ العَلـيم",
      transliteration: "Bismil-laahil-lathee laa yadhurru ma'as-mihi shay'un fil-ardhi wa laa fis-samaa'i wa huwas-samee'ul-'aleem.",
      translation: "In the name of Allah with whose name nothing is harmed on earth nor in the heavens and He is The All-Seeing, The All-Knowing.",
      benefits: "This powerful dhikr provides protection from harm when recited with sincerity. It's a shield of faith for the day ahead.",
      repetition: 3
    },
    {
      id: 5,
      arabic: "اللّهُـمَّ عافِـني في بَدَنـي، اللّهُـمَّ عافِـني في سَمْـعي، اللّهُـمَّ عافِـني في بَصَـري، لا إِلهَ إِلاّ أَنْـتَ",
      transliteration: "Allaahumma 'aafinee fee badanee, allaahumma 'aafinee fee sam'ee, allaahumma 'aafinee fee basaree, laa ilaaha illaa ant.",
      translation: "O Allah, grant my body health, O Allah, grant my hearing health, O Allah, grant my sight health. None has the right to be worshipped except You.",
      benefits: "A comprehensive supplication for physical wellbeing, asking Allah to protect our body and senses from harm and illness.",
      repetition: 3
    }
  ],
  evening: [
    {
      id: 1,
      arabic: "أَمْسَـينا وَأَمْسـى الْمُـلْكُ للهِ وَالْحَمْدُ لله، لا إلهَ إلاّ اللّهُ وَحْدَهُ لا شَريكَ لَهُ، لَهُ الْمُـلْكُ وَلَهُ الْحَمْـدُ وَهُوَ على كُلّ شَيْءٍ قَدير",
      transliteration: "Amsaynaa wa-amsal-mulku lillaahi walhamdu lillah, laa ilaaha illal-laahu wahdahu laa shareeka lah, lahul-mulku walahul-hamd, wahuwa 'alaa kulli shay'in qadeer.",
      translation: "We have reached the evening and at this very time unto Allah belongs all sovereignty, and all praise is for Allah. None has the right to be worshipped except Allah, alone, without partner, to Him belongs all sovereignty and praise and He is over all things omnipotent.",
      benefits: "Evening remembrance of Allah's sovereignty, expressing gratitude for the protection and blessings received throughout the day.",
      repetition: 1
    },
    {
      id: 2,
      arabic: "اللّهُـمَّ بِكَ أَمْسَـينا، وَبِكَ أَصْـبَحْنا، وَبِكَ نَحْـيا، وَبِكَ نَمُـوتُ وَإِلَـيْكَ الْمَصـير",
      transliteration: "Allaahumma bika amsaynaa, wa bika asbahnaa, wa bika nahyaa, wa bika namootu wa ilayka al-maseer.",
      translation: "O Allah, by Your leave we have reached the evening and by Your leave we have reached the morning, by Your leave we live and die and unto You is our return.",
      benefits: "Acknowledging our complete dependence on Allah and surrendering our affairs to Him as we conclude the day.",
      repetition: 1
    },
    {
      id: 3,
      arabic: "أَعـوذُ بِكَلِمـاتِ اللّهِ التّـامّـاتِ مِنْ شَـرِّ ما خَلَـق",
      transliteration: "A'oothu bikalimaatil-laahit-taammaati min sharri maa khalaq.",
      translation: "I take refuge in Allah's perfect words from the evil of what He has created.",
      benefits: "Seeking Allah's protection from all forms of evil and harm. This is a comprehensive prayer for protection during the night.",
      repetition: 3
    },
    {
      id: 4,
      arabic: "اللّهُـمَّ إِنّـي أسْـأَلُـكَ العَـفْوَ وَالعـافِـيةَ في الدُّنْـيا وَالآخِـرَة، اللّهُـمَّ إِنّـي أسْـأَلُـكَ العَـفْوَ وَالعـافِـيةَ في ديني وَدُنْـيايَ وَأهْـلي وَمالـي",
      transliteration: "Allaahumma innee as'alukal-'afwa wal-'aafiyata fid-dunyaa wal-aakhirah, allaahumma innee as'alukal-'afwa wal-'aafiyata fee deenee wa dunyaaya wa ahlee wa maalee.",
      translation: "O Allah, I ask You for forgiveness and well-being in this world and the next. O Allah, I ask You for forgiveness and well-being in my religion, my worldly life, my family and my wealth.",
      benefits: "A comprehensive supplication asking for Allah's forgiveness and protection in all aspects of life - spiritual, worldly, family, and material.",
      repetition: 1
    },
    {
      id: 5,
      arabic: "رَضيـتُ بِاللهِ رَبَّـاً وَبِالإسْلامِ ديـناً وَبِمُحَـمَّدٍ صلى الله عليه وسلم رَسـولاً",
      transliteration: "Radeetu billaahi rabban, wa bil-islaami deenan, wa bi Muhammadin (sallallaahu 'alayhi wa sallam) rasoolan.",
      translation: "I am pleased with Allah as my Lord, and Islam as my religion, and Muhammad (peace and blessings of Allah be upon him) as my Messenger.",
      benefits: "This declaration of contentment with Allah's guidance strengthens faith and brings inner peace. It's a reaffirmation of our Islamic identity.",
      repetition: 3
    }
  ]
};