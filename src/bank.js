// ---------- بنك الكلمات ----------
// كل إدخال: كلمة مشكولة + الأسرة + المستوى (1 شائعة، 2 متوسطة، 3 أقل شيوعًا).
// في أسر الهمزة يشتق المحرك المقعد والسبب من التشكيل نفسه؛ البنك يحمل الكلمة فقط.
// sub للأسر التي تحتاج تصنيفًا لا يظهر من الرسم وحده (lam, tanwin, odd).
// note تتقدم على السبب المشتق عند وجودها (كلمات محفوظة).

const E = (w, level, extra = {}) => ({ w, level, ...extra });

export const BANK = [
  // ===== همزة الوصل والقطع =====
  E('اِبْن', 1, { fam: 'hamza-wasl' }), E('اِسْم', 1, { fam: 'hamza-wasl' }),
  E('اِسْتَمَعَ', 1, { fam: 'hamza-wasl' }), E('اُكْتُبْ', 1, { fam: 'hamza-wasl' }),
  E('اِذْهَبْ', 1, { fam: 'hamza-wasl' }), E('اَلشَّمْس', 1, { fam: 'hamza-wasl' }),
  E('اَلْكِتَاب', 1, { fam: 'hamza-wasl' }),
  E('اِبْنَة', 2, { fam: 'hamza-wasl' }), E('اِثْنَانِ', 2, { fam: 'hamza-wasl' }),
  E('اِسْتَخْرَجَ', 2, { fam: 'hamza-wasl' }), E('اِنْكَسَرَ', 2, { fam: 'hamza-wasl' }),
  E('اِجْلِسْ', 2, { fam: 'hamza-wasl' }), E('اِمْرَأَة', 2, { fam: 'hamza-wasl' }),
  E('اِثْنَتَانِ', 3, { fam: 'hamza-wasl' }), E('اِمْرُؤ', 3, { fam: 'hamza-wasl' }),
  E('اِعْتَرَفَ', 3, { fam: 'hamza-wasl' }), E('اِقْتَدَى', 3, { fam: 'hamza-wasl' }),
  E('أَحْمَد', 1, { fam: 'hamza-wasl' }), E('أَكَلَ', 1, { fam: 'hamza-wasl' }),
  E('أَخَذَ', 1, { fam: 'hamza-wasl' }), E('أَسَد', 1, { fam: 'hamza-wasl' }),
  E('أُمّ', 1, { fam: 'hamza-wasl' }), E('أَب', 1, { fam: 'hamza-wasl' }),
  E('إِسْلَام', 1, { fam: 'hamza-wasl' }), E('إِنَّ', 1, { fam: 'hamza-wasl' }),
  E('أَرْنَب', 2, { fam: 'hamza-wasl' }), E('أَسْوَد', 2, { fam: 'hamza-wasl' }),
  E('إِيمَان', 2, { fam: 'hamza-wasl' }), E('أُخْت', 2, { fam: 'hamza-wasl' }),
  E('إِبْرَاهِيم', 3, { fam: 'hamza-wasl' }), E('إِقْبَال', 3, { fam: 'hamza-wasl' }),

  // ===== الهمزة المتوسطة ===== (المقعد يُشتق من التشكيل)
  E('سَأَلَ', 1, { fam: 'hamza-mid' }), E('سَائِل', 1, { fam: 'hamza-mid' }),
  E('رَأْس', 1, { fam: 'hamza-mid' }), E('ذِئْب', 1, { fam: 'hamza-mid' }),
  E('مُؤْمِن', 1, { fam: 'hamza-mid' }), E('يَأْكُل', 1, { fam: 'hamza-mid' }),
  E('شَأْن', 2, { fam: 'hamza-mid' }), E('رَئِيس', 2, { fam: 'hamza-mid' }),
  E('سَئِمَ', 2, { fam: 'hamza-mid' }), E('بِئْر', 2, { fam: 'hamza-mid' }),
  E('رُؤْيَة', 2, { fam: 'hamza-mid' }), E('قِرَاءَة', 2, { fam: 'hamza-mid' }),
  E('مَسْؤُول', 2, { fam: 'hamza-mid' }), E('سُؤَال', 2, { fam: 'hamza-mid' }),
  E('يَيْئَسُ', 3, { fam: 'hamza-mid' }), E('بَئِسَ', 3, { fam: 'hamza-mid' }),
  E('ضَأْن', 3, { fam: 'hamza-mid' }), E('كَأْس', 3, { fam: 'hamza-mid' }),
  E('فُؤَاد', 3, { fam: 'hamza-mid' }), E('تَفَاؤُل', 3, { fam: 'hamza-mid' }),
  E('بَيْئَة', 3, { fam: 'hamza-mid' }), E('لُؤْلُؤ', 3, { fam: 'hamza-mid' }),
  E('يُؤَدِّي', 3, { fam: 'hamza-mid' }),
  E('مُتَفَائِل', 3, { fam: 'hamza-mid' }),

  // ===== الهمزة المتطرفة =====
  E('قَرَأَ', 1, { fam: 'hamza-end' }), E('شَيْء', 1, { fam: 'hamza-end' }),
  E('ضَوْء', 1, { fam: 'hamza-end' }), E('نَشَأَ', 1, { fam: 'hamza-end' }),
  E('مَسَاء', 1, { fam: 'hamza-end' }), E('دُعَاء', 1, { fam: 'hamza-end' }),
  E('بَطِيء', 2, { fam: 'hamza-end' }), E('بَدْء', 2, { fam: 'hamza-end' }),
  E('جُزْء', 2, { fam: 'hamza-end' }), E('مَلْجَأ', 2, { fam: 'hamza-end' }),
  E('قَارِئ', 2, { fam: 'hamza-end' }), E('بَرِيء', 2, { fam: 'hamza-end' }),
  E('لَجَأَ', 2, { fam: 'hamza-end' }),
  E('مَبْدَأ', 3, { fam: 'hamza-end' }), E('خَطِيئَة', 3, { fam: 'hamza-end' }),
  E('مُرُوءَة', 3, { fam: 'hamza-end' }), E('تَنَبُّؤ', 3, { fam: 'hamza-end' }),
  E('نَبَأ', 3, { fam: 'hamza-end' }), E('بُطْء', 3, { fam: 'hamza-end' }),
  E('مِلْء', 3, { fam: 'hamza-end' }), E('مَلِيء', 3, { fam: 'hamza-end' }),

  // ===== التاء المربوطة والمفتوحة =====
  E('مَدْرَسَة', 1, { fam: 'taa' }), E('شَجَرَة', 1, { fam: 'taa' }),
  E('مَكْتَبَة', 1, { fam: 'taa' }), E('حَدِيقَة', 1, { fam: 'taa' }),
  E('سَنَة', 1, { fam: 'taa' }), E('صَلَاة', 1, { fam: 'taa' }),
  E('لُغَة', 1, { fam: 'taa' }), E('حَيَاة', 1, { fam: 'taa' }),
  E('رَحْمَة', 2, { fam: 'taa' }), E('فَاتِحَة', 2, { fam: 'taa' }),
  E('نِهَايَة', 2, { fam: 'taa' }), E('قِرَاءَة', 2, { fam: 'taa' }),
  E('بَيْئَة', 3, { fam: 'taa' }), E('رُؤْيَة', 3, { fam: 'taa' }),
  E('مَوْعِظَة', 3, { fam: 'taa' }), E('ذَرَّة', 3, { fam: 'taa' }),
  E('بِنْت', 1, { fam: 'taa' }), E('كَتَبْتُ', 1, { fam: 'taa' }),
  E('ذَهَبْتَ', 1, { fam: 'taa' }), E('بَنَات', 1, { fam: 'taa' }),
  E('وَقْت', 2, { fam: 'taa' }), E('مَاتَتْ', 2, { fam: 'taa' }),
  E('نَبَات', 2, { fam: 'taa' }), E('سَكَتَ', 2, { fam: 'taa' }),
  E('مُسْلِمَات', 2, { fam: 'taa' }), E('ثَبَتَ', 2, { fam: 'taa' }),
  E('تُوت', 3, { fam: 'taa' }),

  // ===== الألف اللينة =====
  E('إِلَى', 1, { fam: 'alif-maqsura' }), E('عَلَى', 1, { fam: 'alif-maqsura' }),
  E('حَتَّى', 1, { fam: 'alif-maqsura' }), E('مَشَى', 1, { fam: 'alif-maqsura' }),
  E('سَعَى', 2, { fam: 'alif-maqsura' }), E('رَمَى', 2, { fam: 'alif-maqsura' }),
  E('بَكَى', 2, { fam: 'alif-maqsura' }), E('فَتًى', 2, { fam: 'alif-maqsura' }),
  E('هُدًى', 2, { fam: 'alif-maqsura' }), E('أُنْثَى', 2, { fam: 'alif-maqsura' }),
  E('مُسْتَشْفًى', 2, { fam: 'alif-maqsura' }), E('ذِكْرَى', 2, { fam: 'alif-maqsura' }),
  E('مُوسَى', 2, { fam: 'alif-maqsura' }), E('بَقَى', 2, { fam: 'alif-maqsura' }),
  E('لَدَى', 3, { fam: 'alif-maqsura' }), E('نَدًى', 3, { fam: 'alif-maqsura' }),
  E('كُبْرَى', 3, { fam: 'alif-maqsura' }), E('صُغْرَى', 3, { fam: 'alif-maqsura' }),
  E('خُطَى', 3, { fam: 'alif-maqsura' }), E('عِيسَى', 3, { fam: 'alif-maqsura' }),
  E('يَحْيَى', 3, { fam: 'alif-maqsura' }),
  E('دَعَا', 1, { fam: 'alif-maqsura' }), E('نَمَا', 2, { fam: 'alif-maqsura' }),
  E('عَفَا', 2, { fam: 'alif-maqsura' }), E('بَدَا', 3, { fam: 'alif-maqsura' }),
  E('عَلَا', 3, { fam: 'alif-maqsura' }), E('عَصَا', 3, { fam: 'alif-maqsura' }),
  E('صَفَا', 3, { fam: 'alif-maqsura' }), E('غَزَا', 3, { fam: 'alif-maqsura' }),
  E('دُنْيَا', 2, { fam: 'alif-maqsura', note: 'كلمة محفوظة: الدنيا تُكتب بالألف التامة وإن كان أصلها ياء' }),

  // ===== الألف الفارقة =====
  E('كَتَبُوا', 1, { fam: 'alif-fariqa' }), E('ذَهَبُوا', 1, { fam: 'alif-fariqa' }),
  E('نَجَحُوا', 1, { fam: 'alif-fariqa' }), E('دَخَلُوا', 1, { fam: 'alif-fariqa' }),
  E('لَعِبُوا', 2, { fam: 'alif-fariqa' }), E('عَلِمُوا', 2, { fam: 'alif-fariqa' }),
  E('تَفَضَّلُوا', 2, { fam: 'alif-fariqa' }), E('اِجْتَهَدُوا', 2, { fam: 'alif-fariqa' }),
  E('قَرَؤُوا', 3, { fam: 'alif-fariqa' }), E('أُولُوا', 3, { fam: 'alif-fariqa' }),
  E('يَكْتُبُوا', 3, { fam: 'alif-fariqa' }),
  E('نُمُوّ', 2, { fam: 'alif-fariqa', sub: 'root-waw' }),
  E('عَفْو', 2, { fam: 'alif-fariqa', sub: 'root-waw' }),
  E('هُوَ', 2, { fam: 'alif-fariqa', sub: 'root-waw' }),
  E('عُلُوّ', 3, { fam: 'alif-fariqa', sub: 'root-waw' }),

  // ===== اللام الشمسية والقمرية =====
  E('الشَّمْس', 1, { fam: 'lam', sub: 'shams' }), E('النُّور', 1, { fam: 'lam', sub: 'shams' }),
  E('الرَّجُل', 1, { fam: 'lam', sub: 'shams' }), E('السَّلَام', 1, { fam: 'lam', sub: 'shams' }),
  E('الطَّالِب', 1, { fam: 'lam', sub: 'shams' }), E('الدَّرْس', 1, { fam: 'lam', sub: 'shams' }),
  E('النَّجْم', 1, { fam: 'lam', sub: 'shams' }), E('الصَّبَاح', 1, { fam: 'lam', sub: 'shams' }),
  E('الثَّلْج', 2, { fam: 'lam', sub: 'shams' }), E('الذَّهَب', 2, { fam: 'lam', sub: 'shams' }),
  E('الزَّيْتُون', 2, { fam: 'lam', sub: 'shams' }), E('التَّمْر', 2, { fam: 'lam', sub: 'shams' }),
  E('اللَّيْل', 2, { fam: 'lam', sub: 'shams' }), E('الضَّيْف', 3, { fam: 'lam', sub: 'shams' }),
  E('الظِّلّ', 3, { fam: 'lam', sub: 'shams' }),
  E('القَمَر', 1, { fam: 'lam', sub: 'qamar' }), E('البَيْت', 1, { fam: 'lam', sub: 'qamar' }),
  E('الجَبَل', 1, { fam: 'lam', sub: 'qamar' }), E('العِلْم', 1, { fam: 'lam', sub: 'qamar' }),
  E('القَلَم', 1, { fam: 'lam', sub: 'qamar' }), E('الكِتَاب', 1, { fam: 'lam', sub: 'qamar' }),
  E('المَدْرَسَة', 1, { fam: 'lam', sub: 'qamar' }), E('الوَلَد', 1, { fam: 'lam', sub: 'qamar' }),
  E('الحَقِيبَة', 2, { fam: 'lam', sub: 'qamar' }), E('الخُبْز', 2, { fam: 'lam', sub: 'qamar' }),
  E('الغَابَة', 2, { fam: 'lam', sub: 'qamar' }), E('الفَجْر', 2, { fam: 'lam', sub: 'qamar' }),
  E('الأَمَل', 2, { fam: 'lam', sub: 'qamar' }), E('الهِلَال', 3, { fam: 'lam', sub: 'qamar' }),
  E('اليَقِين', 3, { fam: 'lam', sub: 'qamar' }),

  // ===== ألف التنوين =====
  E('كِتَابًا', 1, { fam: 'tanwin', sub: 'alif' }), E('شُكْرًا', 1, { fam: 'tanwin', sub: 'alif' }),
  E('أَهْلًا', 1, { fam: 'tanwin', sub: 'alif' }), E('مَرْحَبًا', 1, { fam: 'tanwin', sub: 'alif' }),
  E('شَيْئًا', 2, { fam: 'tanwin', sub: 'alif' }), E('بَدْءًا', 3, { fam: 'tanwin', sub: 'alif' }),
  E('جُزْءًا', 3, { fam: 'tanwin', sub: 'alif' }), E('ضَوْءًا', 3, { fam: 'tanwin', sub: 'alif' }),
  E('مَدْرَسَةً', 1, { fam: 'tanwin', sub: 'taa' }), E('شَجَرَةً', 1, { fam: 'tanwin', sub: 'taa' }),
  E('صَدِيقَةً', 2, { fam: 'tanwin', sub: 'taa' }), E('حَدِيقَةً', 2, { fam: 'tanwin', sub: 'taa' }),
  E('فَتًى', 2, { fam: 'tanwin', sub: 'maqsura' }), E('هُدًى', 2, { fam: 'tanwin', sub: 'maqsura' }),
  E('مُسْتَشْفًى', 3, { fam: 'tanwin', sub: 'maqsura' }),
  E('نَشَأً', 3, { fam: 'tanwin', sub: 'hamza-alif' }), E('مَبْدَأً', 3, { fam: 'tanwin', sub: 'hamza-alif' }),
  E('مَسَاءً', 3, { fam: 'tanwin', sub: 'hamza-alif' }), E('دُعَاءً', 3, { fam: 'tanwin', sub: 'hamza-alif' }),

  // ===== كلمات محفوظة الرسم =====
  E('هَذَا', 1, { fam: 'odd', wrongs: ['هَاذَا'], note: 'ألف بعد الهاء تُنطق ولا تُكتب: هذا' }),
  E('لَكِن', 1, { fam: 'odd', wrongs: ['لَاكِن'], note: 'ألف بعد اللام تُنطق ولا تُكتب: لكن' }),
  E('ذَلِكَ', 2, { fam: 'odd', wrongs: ['ذَالِكَ'], note: 'ألف بعد الذال تُنطق ولا تُكتب: ذلك' }),
  E('هَؤُلَاء', 2, { fam: 'odd', wrongs: ['هَاؤُلَاء'], note: 'ألف بعد الواو تُنطق ولا تُكتب: هؤلاء' }),
  E('الرَّحْمَن', 2, { fam: 'odd', wrongs: ['الرَّحَامَن'], note: 'ألف بعد الحاء تُنطق ولا تُكتب: الرحمن' }),
  E('عَمْرٌو', 2, { fam: 'odd', wrongs: ['عَمْرٌ'], note: 'واو تُكتب ولا تُنطق فرقًا بين عَمْرو وعُمَر' }),
  E('مِئَة', 2, { fam: 'odd', wrongs: ['مَائَة'], note: 'الألف في مئة تُنطق ولا تُكتب في الرسم الفصيح (ومائة رسم شائع مقبول عند كثيرين)' }),
  E('أُولَئِكَ', 3, { fam: 'odd', wrongs: ['أُولَائِكَ'], note: 'ألف بعد اللام تُنطق ولا تُكتب: أولئك' }),
  E('أُولُو', 3, { fam: 'odd', wrongs: ['أُولُوا'], note: 'واو أُولُو أصلية تُكتب ولا تُنطق ولا تُلحقها ألف، بخلاف واو الجماعة' }),
  // ===== توسعة 0.2.0: كلمات جديدة (مضافة بعد مراجعة يدوية لكل كلمة) =====

  // همزة الوصل والقطع — وصل
  E('اِنْطَلَقَ', 2, { fam: 'hamza-wasl' }), E('اِجْتَمَعَ', 2, { fam: 'hamza-wasl' }),
  E('اِسْتَعْمَلَ', 2, { fam: 'hamza-wasl' }), E('اِخْتَبَرَ', 3, { fam: 'hamza-wasl' }),
  E('اِنْتَهَى', 3, { fam: 'hamza-wasl' }), E('اُدْخُلْ', 1, { fam: 'hamza-wasl' }),
  E('اِفْتَحْ', 1, { fam: 'hamza-wasl' }), E('اِسْمَعْ', 1, { fam: 'hamza-wasl' }),
  E('اِنْتَبِهْ', 2, { fam: 'hamza-wasl' }), E('اِسْتِخْدَام', 3, { fam: 'hamza-wasl' }),
  E('اِخْتِبَار', 2, { fam: 'hamza-wasl' }), E('اِجْتِمَاع', 2, { fam: 'hamza-wasl' }),
  E('اِقْتَرَبَ', 3, { fam: 'hamza-wasl' }), E('اِبْتَعَدَ', 3, { fam: 'hamza-wasl' }),
  E('اِسْتَقَامَ', 3, { fam: 'hamza-wasl' }),
  // همزة الوصل والقطع — قطع
  E('أَمَل', 1, { fam: 'hamza-wasl' }), E('أَخ', 1, { fam: 'hamza-wasl' }),
  E('أَرْض', 1, { fam: 'hamza-wasl' }), E('أُذُن', 2, { fam: 'hamza-wasl' }),
  E('إِنْسَان', 1, { fam: 'hamza-wasl' }), E('أَخْرَجَ', 1, { fam: 'hamza-wasl' }),
  E('أَمَرَ', 2, { fam: 'hamza-wasl' }), E('إِنَاء', 3, { fam: 'hamza-wasl' }),
  E('أَصْل', 2, { fam: 'hamza-wasl' }), E('أَلْوَان', 3, { fam: 'hamza-wasl' }),
  E('إِبِل', 3, { fam: 'hamza-wasl' }), E('أَحْسَنَ', 2, { fam: 'hamza-wasl' }),
  E('إِقَامَة', 3, { fam: 'hamza-wasl' }), E('أُسْتَاذ', 1, { fam: 'hamza-wasl' }),

  // الهمزة المتوسطة
  E('رَأْي', 1, { fam: 'hamza-mid' }), E('بَأْس', 2, { fam: 'hamza-mid' }),
  E('فَأْر', 1, { fam: 'hamza-mid' }), E('كَأَنَّ', 2, { fam: 'hamza-mid' }),
  E('مُؤَنَّث', 3, { fam: 'hamza-mid' }), E('مُؤَرِّخ', 3, { fam: 'hamza-mid' }),
  E('مُؤَسَّسَة', 2, { fam: 'hamza-mid' }), E('جُرْأَة', 3, { fam: 'hamza-mid' }),
  E('عَائِلَة', 1, { fam: 'hamza-mid' }), E('صَائِح', 3, { fam: 'hamza-mid' }),
  E('هَائِل', 3, { fam: 'hamza-mid' }), E('نَائِب', 2, { fam: 'hamza-mid' }),
  E('زَائِر', 2, { fam: 'hamza-mid' }), E('جَائِزَة', 2, { fam: 'hamza-mid' }),
  E('عَائِد', 3, { fam: 'hamza-mid' }), E('بِئْسَ', 2, { fam: 'hamza-mid' }),
  E('ذِئَاب', 3, { fam: 'hamza-mid' }), E('رُؤُوس', 2, { fam: 'hamza-mid' }),
  E('فُؤُوس', 3, { fam: 'hamza-mid' }), E('شُؤُون', 3, { fam: 'hamza-mid' }),
  E('مَسْؤُولِيَّة', 3, { fam: 'hamza-mid' }), E('تَسْأَلُ', 1, { fam: 'hamza-mid' }),

  // الهمزة المتطرفة
  E('شَاطِئ', 2, { fam: 'hamza-end' }), E('هَادِئ', 2, { fam: 'hamza-end' }),
  E('سَمَاء', 1, { fam: 'hamza-end' }), E('بِنَاء', 1, { fam: 'hamza-end' }),
  E('دَوَاء', 1, { fam: 'hamza-end' }), E('غِذَاء', 1, { fam: 'hamza-end' }),
  E('هَوَاء', 1, { fam: 'hamza-end' }), E('رِدَاء', 2, { fam: 'hamza-end' }),
  E('لِقَاء', 2, { fam: 'hamza-end' }), E('نِدَاء', 2, { fam: 'hamza-end' }),
  E('عُلَمَاء', 2, { fam: 'hamza-end' }), E('مَلَأَ', 2, { fam: 'hamza-end' }),
  E('يَلْجَأُ', 2, { fam: 'hamza-end' }), E('يَقْرَأُ', 1, { fam: 'hamza-end' }),
  E('يَبْدَأُ', 1, { fam: 'hamza-end' }), E('مُبْتَدِئ', 3, { fam: 'hamza-end' }),
  E('نَاشِئ', 3, { fam: 'hamza-end' }), E('مُنْشِئ', 3, { fam: 'hamza-end' }),
  E('جَرِيء', 2, { fam: 'hamza-end' }), E('سُوء', 2, { fam: 'hamza-end' }),
  E('هُزْء', 3, { fam: 'hamza-end' }), E('عِبْء', 3, { fam: 'hamza-end' }),
  E('دِفْء', 3, { fam: 'hamza-end' }), E('خَاطِئ', 3, { fam: 'hamza-end' }),

  // التاء المربوطة والمفتوحة
  E('مُدَرِّسَة', 1, { fam: 'taa' }), E('طَالِبَة', 1, { fam: 'taa' }),
  E('زَهْرَة', 1, { fam: 'taa' }), E('قِطَّة', 1, { fam: 'taa' }),
  E('سَاعَة', 1, { fam: 'taa' }), E('سَمَكَة', 2, { fam: 'taa' }),
  E('مُهَنْدِسَة', 2, { fam: 'taa' }), E('مِسْطَرَة', 2, { fam: 'taa' }),
  E('فَرَاشَة', 3, { fam: 'taa' }), E('نَحْلَة', 3, { fam: 'taa' }),
  E('كَتَبَتْ', 1, { fam: 'taa' }), E('فَهِمْتُ', 1, { fam: 'taa' }),
  E('طَالِبَات', 1, { fam: 'taa' }), E('جَلَسْتُ', 2, { fam: 'taa' }),
  E('ذَهَبَتْ', 2, { fam: 'taa' }), E('مُعَلِّمَات', 2, { fam: 'taa' }),
  E('سَاعَات', 2, { fam: 'taa' }), E('أَخَوَات', 3, { fam: 'taa' }),

  // الألف اللينة — مقصورة
  E('أُولَى', 1, { fam: 'alif-maqsura' }), E('بَنَى', 1, { fam: 'alif-maqsura' }),
  E('جَرَى', 1, { fam: 'alif-maqsura' }), E('تَقْوَى', 2, { fam: 'alif-maqsura' }),
  E('مَرْضَى', 2, { fam: 'alif-maqsura' }), E('دَعْوَى', 2, { fam: 'alif-maqsura' }),
  E('حُبْلَى', 3, { fam: 'alif-maqsura' }), E('سَلْوَى', 3, { fam: 'alif-maqsura' }),
  E('مُصْطَفَى', 3, { fam: 'alif-maqsura' }),
  // الألف اللينة — تامة
  E('هَنَا', 1, { fam: 'alif-maqsura' }), E('نَجَا', 2, { fam: 'alif-maqsura' }),
  E('شَكَا', 2, { fam: 'alif-maqsura' }), E('دَنَا', 3, { fam: 'alif-maqsura' }),
  E('سَمَا', 3, { fam: 'alif-maqsura' }), E('تَلَا', 3, { fam: 'alif-maqsura' }),

  // الألف الفارقة
  E('فَهِمُوا', 1, { fam: 'alif-fariqa' }), E('سَافَرُوا', 1, { fam: 'alif-fariqa' }),
  E('أَكَلُوا', 1, { fam: 'alif-fariqa' }), E('شَرِبُوا', 1, { fam: 'alif-fariqa' }),
  E('عَادُوا', 2, { fam: 'alif-fariqa' }), E('اِسْتَمَعُوا', 2, { fam: 'alif-fariqa' }),
  E('شَاهَدُوا', 2, { fam: 'alif-fariqa' }), E('نَامُوا', 2, { fam: 'alif-fariqa' }),
  E('قَامُوا', 2, { fam: 'alif-fariqa' }), E('سَمِعُوا', 2, { fam: 'alif-fariqa' }),
  E('رَجَعُوا', 2, { fam: 'alif-fariqa' }), E('كَسَبُوا', 3, { fam: 'alif-fariqa' }),
  E('فَعَلُوا', 3, { fam: 'alif-fariqa' }), E('يَلْعَبُوا', 3, { fam: 'alif-fariqa' }),
  E('يَذْهَبُوا', 3, { fam: 'alif-fariqa' }),

  // اللام الشمسية والقمرية — شمسية
  E('السَّمَاء', 1, { fam: 'lam', sub: 'shams' }), E('الصَّوْت', 1, { fam: 'lam', sub: 'shams' }),
  E('الشَّجَرَة', 1, { fam: 'lam', sub: 'shams' }), E('الزَّهْر', 2, { fam: 'lam', sub: 'shams' }),
  E('الثَّوْب', 2, { fam: 'lam', sub: 'shams' }), E('السَّعَادَة', 2, { fam: 'lam', sub: 'shams' }),
  E('التِّلْمِيذ', 2, { fam: 'lam', sub: 'shams' }), E('اللُّغَة', 2, { fam: 'lam', sub: 'shams' }),
  E('النَّهْر', 2, { fam: 'lam', sub: 'shams' }), E('السُّوق', 2, { fam: 'lam', sub: 'shams' }),
  E('الدَّوَاء', 3, { fam: 'lam', sub: 'shams' }), E('الشُّكْر', 3, { fam: 'lam', sub: 'shams' }),
  E('الصِّدْق', 3, { fam: 'lam', sub: 'shams' }), E('الرُّوح', 3, { fam: 'lam', sub: 'shams' }),
  // قمرية
  E('العَيْن', 1, { fam: 'lam', sub: 'qamar' }), E('الفَم', 1, { fam: 'lam', sub: 'qamar' }),
  E('الأَب', 1, { fam: 'lam', sub: 'qamar' }), E('الأُمّ', 1, { fam: 'lam', sub: 'qamar' }),
  E('الوَرْد', 1, { fam: 'lam', sub: 'qamar' }), E('المَاء', 1, { fam: 'lam', sub: 'qamar' }),
  E('الأَرْض', 1, { fam: 'lam', sub: 'qamar' }), E('الحُبّ', 2, { fam: 'lam', sub: 'qamar' }),
  E('القُرْآن', 2, { fam: 'lam', sub: 'qamar' }), E('الهَوَاء', 2, { fam: 'lam', sub: 'qamar' }),
  E('البَحْر', 2, { fam: 'lam', sub: 'qamar' }), E('العَسَل', 2, { fam: 'lam', sub: 'qamar' }),
  E('الخَيْر', 2, { fam: 'lam', sub: 'qamar' }), E('الكَوْكَب', 3, { fam: 'lam', sub: 'qamar' }),

  // ألف التنوين — بألف
  E('قَلَمًا', 1, { fam: 'tanwin', sub: 'alif' }), E('يَوْمًا', 1, { fam: 'tanwin', sub: 'alif' }),
  E('بَيْتًا', 1, { fam: 'tanwin', sub: 'alif' }), E('وَلَدًا', 1, { fam: 'tanwin', sub: 'alif' }),
  E('بَابًا', 2, { fam: 'tanwin', sub: 'alif' }), E('رَجُلًا', 2, { fam: 'tanwin', sub: 'alif' }),
  E('عِلْمًا', 2, { fam: 'tanwin', sub: 'alif' }), E('دَرْسًا', 2, { fam: 'tanwin', sub: 'alif' }),
  E('عَمَلًا', 3, { fam: 'tanwin', sub: 'alif' }),
  // بتاء مربوطة
  E('كِتَابَةً', 2, { fam: 'tanwin', sub: 'taa' }), E('زَهْرَةً', 2, { fam: 'tanwin', sub: 'taa' }),
  E('سَاعَةً', 2, { fam: 'tanwin', sub: 'taa' }), E('مُعَلِّمَةً', 3, { fam: 'tanwin', sub: 'taa' }),
  // قبل همزة على ألف
  E('مَاءً', 2, { fam: 'tanwin', sub: 'hamza-alif' }), E('بِنَاءً', 3, { fam: 'tanwin', sub: 'hamza-alif' }),

  // كلمات محفوظة الرسم
  E('هَذِهِ', 1, { fam: 'odd', wrongs: ['هَاذِهِ'], note: 'ألف بعد الهاء تُنطق ولا تُكتب: هذه' }),
  E('لَكِنَّ', 1, { fam: 'odd', wrongs: ['لَاكِنَّ'], note: 'ألف بعد اللام تُنطق ولا تُكتب: لكنّ' }),
  E('اللَّهُ', 1, { fam: 'odd', wrongs: ['اللَاهُ'], note: 'اسم الجلالة يُكتب الله، ولا ألف بعد اللام' }),
  E('دَاوُود', 3, { fam: 'odd', wrongs: ['دَاوُد'], note: 'واو ثانية تُكتب ولا تُنطق: داوود' }),
  E('طَاوُوس', 3, { fam: 'odd', wrongs: ['طَاوُس'], note: 'واو ثانية تُكتب ولا تُنطق: طاووس' }),
];

export const byFamily = (fam) => BANK.filter((e) => e.fam === fam);
export const BANK_STATS = () => {
  const s = {};
  for (const e of BANK) s[e.fam] = (s[e.fam] || 0) + 1;
  return { total: BANK.length, byFamily: s };
};
