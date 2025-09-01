document.addEventListener('DOMContentLoaded', () => {

  // --- 75 QUESTIONS for Unit 2: Structure of Atoms ---
  // IMPORTANT: Replace these placeholder questions with your actual 75 questions.
  // Make sure to have both 'question' (English) and 'urdu_question' (Urdu) fields,
  // 'options' (an array of choices), and the 'answer' field for each question.
  const questions_data = [
    {"question": "What is the smallest unit of an element that retains its chemical properties?", "urdu_question": "عنصر کی سب سے چھوٹی اکائی کیا ہے جو اپنی کیمیائی خصوصیات کو برقرار رکھتی ہے؟", "options": ["Molecule", "Atom", "Ion", "Compound"], "answer": "Atom"},
    {"question": "Who proposed the first atomic theory?", "urdu_question": "پہلا جوہری نظریہ کس نے پیش کیا؟", "options": ["Ernest Rutherford", "Niels Bohr", "John Dalton", "J.J. Thomson"], "answer": "John Dalton"},
    {"question": "Which subatomic particle has a negative charge?", "urdu_question": "کس ذیلی ایٹمی ذرہ پر منفی چارج ہوتا ہے؟", "options": ["Proton", "Neutron", "Electron", "Photon"], "answer": "Electron"},
    {"question": "Where are protons and neutrons located in an atom?", "urdu_question": "ایک ایٹم میں پروٹان اور نیوٹران کہاں واقع ہوتے ہیں؟", "options": ["Electron cloud", "Nucleus", "Orbitals", "Shells"], "answer": "Nucleus"},
    {"question": "What determines the atomic number of an element?", "urdu_question": "کسی عنصر کا جوہری عدد (atomic number) کیا طے کرتا ہے؟", "options": ["Number of neutrons", "Number of protons", "Number of electrons", "Mass number"], "answer": "Number of protons"},
    {"question": "Isotopes of an element have the same number of protons but different numbers of what?", "urdu_question": "ایک عنصر کے آاسوٹوپس میں پروٹان کی تعداد تو ایک جیسی ہوتی ہے لیکن کس کی تعداد مختلف ہوتی ہے؟", "options": ["Electrons", "Neutrons", "Protons", "Nuclei"], "answer": "Neutrons"},
    {"question": "Which model of the atom is often called the 'plum pudding' model?", "urdu_question": "ایٹم کے کس ماڈل کو اکثر 'پلم پڈنگ' ماڈل کہا جاتا ہے؟", "options": ["Rutherford's model", "Bohr's model", "Dalton's model", "Thomson's model"], "answer": "Thomson's model"},
    {"question": "Who discovered the electron?", "urdu_question": "الیکٹران کس نے دریافت کیا؟", "options": ["Ernest Rutherford", "Niels Bohr", "John Dalton", "J.J. Thomson"], "answer": "J.J. Thomson"},
    {"question": "Rutherford's gold foil experiment led to the discovery of the:", "urdu_question": "ردرفورڈ کے سونے کے ورق کے تجربے سے کس چیز کی دریافت ہوئی؟", "options": ["Electron", "Proton", "Neutron", "Nucleus"], "answer": "Nucleus"},
    {"question": "What is the mass number of an atom?", "urdu_question": "ایک ایٹم کا ماس نمبر (mass number) کیا ہے؟", "options": ["Number of protons", "Number of neutrons", "Sum of protons and electrons", "Sum of protons and neutrons"], "answer": "Sum of protons and neutrons"},
    {"question": "Which subatomic particle has no charge?", "urdu_question": "کس ذیلی ایٹمی ذرہ پر کوئی چارج نہیں ہوتا؟", "options": ["Proton", "Neutron", "Electron", "Ion"], "answer": "Neutron"},
    {"question": "Electrons revolve around the nucleus in fixed paths called:", "urdu_question": "الیکٹران نیوکلئس کے گرد مقررہ راستوں میں گردش کرتے ہیں جنہیں کیا کہتے ہیں؟", "options": ["Orbits/Shells", "Clouds", "Nucleoli", "Valence zones"], "answer": "Orbits/Shells"},
    {"question": "According to Bohr's model, what happens when an electron moves from a higher energy level to a lower energy level?", "urdu_question": "بوہر کے ماڈل کے مطابق، جب ایک الیکٹران زیادہ توانائی کی سطح سے کم توانائی کی سطح پر جاتا ہے تو کیا ہوتا ہے؟", "options": ["It absorbs energy", "It emits energy", "Its mass increases", "Its charge changes"], "answer": "It emits energy"},
    {"question": "What is the maximum number of electrons in the first shell (K shell)?", "urdu_question": "پہلے شیل (K شیل) میں الیکٹرانز کی زیادہ سے زیادہ تعداد کتنی ہوتی ہے؟", "options": ["2", "8", "18", "32"], "answer": "2"},
    {"question": "The number of electrons in the outermost shell of an atom determines its:", "urdu_question": "ایٹم کے سب سے بیرونی شیل میں الیکٹرانز کی تعداد اس کی کیا طے کرتی ہے؟", "options": ["Atomic mass", "Isotope number", "Chemical reactivity", "Density"], "answer": "Chemical reactivity"},
    {"question": "What is an ion?", "urdu_question": "ایک آئن (ion) کیا ہے؟", "options": ["An atom with a neutral charge", "An atom with a fixed number of neutrons", "An atom with a net electrical charge", "An atom with more protons than electrons"], "answer": "An atom with a net electrical charge"},
    {"question": "A positively charged ion is called a:", "urdu_question": "ایک مثبت چارج والے آئن کو کیا کہتے ہیں؟", "options": ["Anion", "Cation", "Isotope", "Molecule"], "answer": "Cation"},
    {"question": "A negatively charged ion is called an:", "urdu_question": "ایک منفی چارج والے آئن کو کیا کہتے ہیں؟", "options": ["Anion", "Cation", "Isotope", "Molecule"], "answer": "Anion"},
    {"question": "Who discovered the neutron?", "urdu_question": "نیوٹران کس نے دریافت کیا؟", "options": ["Ernest Rutherford", "James Chadwick", "J.J. Thomson", "John Dalton"], "answer": "James Chadwick"},
    {"question": "The unit of charge of an electron is:", "urdu_question": "الیکٹران کے چارج کی اکائی کیا ہے؟", "options": ["Coulomb", "Ampere", "Volt", "Ohm"], "answer": "Coulomb"},
    {"question": "Which term refers to atoms of the same element that have different mass numbers?", "urdu_question": "کون سی اصطلاح ایک ہی عنصر کے ان ایٹموں کے لیے استعمال ہوتی ہے جن کے ماس نمبر مختلف ہوتے ہیں؟", "options": ["Isomers", "Allotropes", "Isotopes", "Isobars"], "answer": "Isotopes"},
    {"question": "What is the approximate mass of an electron compared to a proton?", "urdu_question": "پروٹان کے مقابلے میں ایک الیکٹران کا تخمینی ماس کتنا ہوتا ہے؟", "options": ["About the same", "Much heavier", "Much lighter", "Zero"], "answer": "Much lighter"},
    {"question": "The number of protons in an atom is equal to the number of what, in a neutral atom?", "urdu_question": "ایک نیوٹرل ایٹم میں پروٹان کی تعداد کس کی تعداد کے برابر ہوتی ہے؟", "options": ["Neutrons", "Electrons", "Valence electrons", "Nucleons"], "answer": "Electrons"},
    {"question": "Which orbital shape is spherical?", "urdu_question": "کس اوربیٹل کی شکل گول (spherical) ہوتی ہے؟", "options": ["p orbital", "d orbital", "s orbital", "f orbital"], "answer": "s orbital"},
    {"question": "How many electrons can a p orbital hold?", "urdu_question": "ایک p اوربیٹل کتنے الیکٹران رکھ سکتا ہے؟", "options": ["1", "2", "6", "10"], "answer": "2"},
    {"question": "What does the 'Aufbau principle' state?", "urdu_question": "Aufbau کے اصول کے مطابق کیا ہے؟", "options": ["Electrons fill higher energy orbitals first", "Electrons fill lower energy orbitals first", "Electrons always pair up", "No two electrons can have the same quantum numbers"], "answer": "Electrons fill lower energy orbitals first"},
    {"question": "Hund's rule states that electrons will occupy orbitals of the same energy singly before pairing up. This is for which type of degenerate orbitals?", "urdu_question": "ہنڈ کا اصول بیان کرتا ہے کہ الیکٹران ایک ہی توانائی کے اوربیٹلز کو جوڑا بنانے سے پہلے تنہا بھریں گے۔ یہ کس قسم کے ڈی جنریٹ اوربیٹلز کے لیے ہے؟", "options": ["s orbitals", "p orbitals", "d orbitals", "f orbitals"], "answer": "p orbitals"},
    {"question": "What is the Pauli Exclusion Principle?", "urdu_question": "پاؤلی کا استثنیٰ کا اصول (Pauli Exclusion Principle) کیا ہے؟", "options": ["Electrons fill lower energy orbitals first", "No two electrons in an atom can have the same four quantum numbers", "Electrons occupy orbitals singly before pairing", "Electrons orbit the nucleus in fixed paths"], "answer": "No two electrons in an atom can have the same four quantum numbers"},
    {"question": "What is the maximum number of electrons in the second shell (L shell)?", "urdu_question": "دوسرے شیل (L شیل) میں الیکٹرانز کی زیادہ سے زیادہ تعداد کتنی ہوتی ہے؟", "options": ["2", "8", "18", "32"], "answer": "8"},
    {"question": "What is the maximum number of electrons in the third shell (M shell)?", "urdu_question": "تیسرے شیل (M شیل) میں الیکٹرانز کی زیادہ سے زیادہ تعداد کتنی ہوتی ہے؟", "options": ["2", "8", "18", "32"], "answer": "18"},
    {"question": "What is the maximum number of electrons in the fourth shell (N shell)?", "urdu_question": "چوتھے شیل (N شیل) میں الیکٹرانز کی زیادہ سے زیادہ تعداد کتنی ہوتی ہے؟", "options": ["2", "8", "18", "32"], "answer": "32"},
    {"question": "The atomic mass unit (amu) is approximately equal to the mass of which subatomic particle?", "urdu_question": "جوہری ماس یونٹ (amu) کس ذیلی ایٹمی ذرہ کے ماس کے تقریبا برابر ہے؟", "options": ["Electron", "Proton", "Neutron", "Photon"], "answer": "Proton"},
    {"question": "Which isotope of Hydrogen has one proton and one neutron?", "urdu_question": "ہائیڈروجن کے کس آاسوٹوپ میں ایک پروٹان اور ایک نیوٹران ہوتا ہے؟", "options": ["Protium", "Deuterium", "Tritium", "Hydrogen-4"], "answer": "Deuterium"},
    {"question": "Which isotope of Hydrogen has one proton and two neutrons?", "urdu_question": "ہائیڈروجن کے کس آاسوٹوپ میں ایک پروٹان اور دو نیوٹران ہوتے ہیں؟", "options": ["Protium", "Deuterium", "Tritium", "Hydrogen-4"], "answer": "Tritium"},
    {"question": "What are valence electrons?", "urdu_question": "ویلنس الیکٹرانز (valence electrons) کیا ہوتے ہیں؟", "options": ["Electrons in the nucleus", "Innermost shell electrons", "Outermost shell electrons", "Electrons with positive charge"], "answer": "Outermost shell electrons"},
    {"question": "Which noble gas has the electron configuration 1s²?", "urdu_question": "کس نوبل گیس کی الیکٹرانک کنفیگریشن 1s² ہے؟", "options": ["Neon", "Argon", "Helium", "Krypton"], "answer": "Helium"},
    {"question": "The concept of quantization of energy was introduced by:", "urdu_question": "توانائی کی مقدار بندی کا تصور کس نے پیش کیا؟", "options": ["Dalton", "Rutherford", "Bohr", "Planck"], "answer": "Planck"},
    {"question": "The dual nature of matter (particle and wave) was proposed by:", "urdu_question": "مادے کی دوہری نوعیت (ذرات اور لہر) کس نے پیش کی؟", "options": ["Einstein", "De Broglie", "Heisenberg", "Schrödinger"], "answer": "De Broglie"},
    {"question": "Heisenberg's Uncertainty Principle states that it is impossible to simultaneously know with precision both the position and what other property of an electron?", "urdu_question": "ہائیزنبرگ کا غیر یقینی کا اصول بیان کرتا ہے کہ الیکٹران کی پوزیشن اور کس دوسری خاصیت کو بیک وقت درستگی سے جاننا ناممکن ہے؟", "options": ["Energy", "Mass", "Momentum", "Charge"], "answer": "Momentum"},
    {"question": "The region around the nucleus where the probability of finding an electron is maximum is called a(n):", "urdu_question": "نیوکلئس کے گرد کا وہ علاقہ جہاں الیکٹران کے پائے جانے کا امکان سب سے زیادہ ہو، کیا کہلاتا ہے؟", "options": ["Orbit", "Shell", "Orbital", "Path"], "answer": "Orbital"},
    {"question": "How many p orbitals are there in a subshell?", "urdu_question": "ایک سب شیل میں کتنے p اوربیٹل ہوتے ہیں؟", "options": ["1", "3", "5", "7"], "answer": "3"},
    {"question": "How many d orbitals are there in a subshell?", "urdu_question": "ایک سب شیل میں کتنے d اوربیٹل ہوتے ہیں؟", "options": ["1", "3", "5", "7"], "answer": "5"},
    {"question": "How many f orbitals are there in a subshell?", "urdu_question": "ایک سب شیل میں کتنے f اوربیٹل ہوتے ہیں؟", "options": ["1", "3", "5", "7"], "answer": "7"},
    {"question": "The atomic number of an element with 6 protons, 6 neutrons, and 6 electrons is:", "urdu_question": "ایک عنصر کا جوہری عدد کیا ہے جس میں 6 پروٹان، 6 نیوٹران اور 6 الیکٹران ہیں؟", "options": ["6", "12", "18", "0"], "answer": "6"},
    {"question": "The mass number of an element with 7 protons and 8 neutrons is:", "urdu_question": "ایک عنصر کا ماس نمبر کیا ہے جس میں 7 پروٹان اور 8 نیوٹران ہیں؟", "options": ["7", "8", "15", "1"], "answer": "15"},
    {"question": "Which fundamental force holds the nucleus together?", "urdu_question": "کون سی بنیادی قوت نیوکلئس کو آپس میں جوڑ کر رکھتی ہے؟", "options": ["Gravitational force", "Electromagnetic force", "Strong nuclear force", "Weak nuclear force"], "answer": "Strong nuclear force"},
    {"question": "What is the charge of a proton?", "urdu_question": "پروٹان کا چارج کیا ہے؟", "options": ["Negative", "Positive", "Neutral", "Variable"], "answer": "Positive"},
    {"question": "The discovery of radioactivity was made by:", "urdu_question": "ریڈیو ایکٹیویٹی کی دریافت کس نے کی؟", "options": ["Marie Curie", "Henri Becquerel", "Ernest Rutherford", "Pierre Curie"], "answer": "Henri Becquerel"},
    {"question": "Alpha particles are essentially nuclei of which element?", "urdu_question": "الفا ذرات بنیادی طور پر کس عنصر کے نیوکلئس ہوتے ہیں؟", "options": ["Hydrogen", "Helium", "Lithium", "Oxygen"], "answer": "Helium"},
    {"question": "Beta particles are fast-moving:", "urdu_question": "بیٹا ذرات تیز رفتار کیا ہوتے ہیں؟", "options": ["Protons", "Neutrons", "Electrons", "Photons"], "answer": "Electrons"},
    {"question": "Gamma rays are a form of:", "urdu_question": "گاما شعاعیں کس کی ایک شکل ہیں؟", "options": ["Particles", "Electromagnetic radiation", "Sound waves", "Heat energy"], "answer": "Electromagnetic radiation"},
    {"question": "What does a chemical symbol like 'O' represent?", "urdu_question": "ایک کیمیائی علامت جیسے 'O' کس کی نمائندگی کرتی ہے؟", "options": ["An atom of Oxygen", "A molecule of Oxygen", "An ion of Oxygen", "An isotope of Oxygen"], "answer": "An atom of Oxygen"},
    {"question": "Who developed the periodic table based on atomic mass?", "urdu_question": "جوہری ماس کی بنیاد پر متواتر جدول (periodic table) کس نے تیار کیا؟", "options": ["Henry Moseley", "Dmitri Mendeleev", "John Dalton", "Niels Bohr"], "answer": "Dmitri Mendeleev"},
    {"question": "Who rearranged the periodic table based on atomic number?", "urdu_question": "کس نے جوہری عدد کی بنیاد پر متواتر جدول کو دوبارہ ترتیب دیا؟", "options": ["Henry Moseley", "Dmitri Mendeleev", "John Dalton", "Niels Bohr"], "answer": "Henry Moseley"},
    {"question": "The electron configuration of Sodium (Na), atomic number 11, is:", "urdu_question": "سوڈیم (Na) کا الیکٹرانک کنفیگریشن کیا ہے، جس کا جوہری عدد 11 ہے؟", "options": ["[Ne] 3s¹", "1s² 2s² 2p⁶ 3s²", "1s² 2s² 2p⁵ 3s²", "[He] 2s¹"], "answer": "[Ne] 3s¹"},
    {"question": "What is the common term for the emission of light by excited atoms?", "urdu_question": "جوش زدہ ایٹموں سے روشنی کے اخراج کو عام طور پر کیا کہتے ہیں؟", "options": ["Absorption", "Ionization", "Emission spectrum", "Fluorescence"], "answer": "Emission spectrum"},
    {"question": "The quantum mechanical model of the atom describes electrons as:", "urdu_question": "ایٹم کا کوانٹم مکینیکل ماڈل الیکٹران کو کس طرح بیان کرتا ہے؟", "options": ["Fixed particles in orbit", "Particles with definite momentum", "Waves in specific regions", "Small, solid spheres"], "answer": "Waves in specific regions"},
    {"question": "What is an isobar?", "urdu_question": "آاسوبار (isobar) کیا ہے؟", "options": ["Atoms with same atomic number, different mass number", "Atoms with different atomic number, same mass number", "Atoms with same number of neutrons", "Atoms with same number of electrons"], "answer": "Atoms with different atomic number, same mass number"},
    {"question": "What is an isotone?", "urdu_question": "آاسوٹون (isotone) کیا ہے؟", "options": ["Atoms with same atomic number, different mass number", "Atoms with different atomic number, same mass number", "Atoms with same number of neutrons", "Atoms with same number of electrons"], "answer": "Atoms with same number of neutrons"},
    {"question": "The energy of an electron in an atom is quantized, meaning it can only exist at specific energy levels. Who proposed this?", "urdu_question": "ایک ایٹم میں الیکٹران کی توانائی کوانٹائزڈ ہوتی ہے، یعنی یہ صرف مخصوص توانائی کی سطحوں پر موجود ہو سکتی ہے۔ یہ کس نے تجویز کیا؟", "options": ["Dalton", "Rutherford", "Bohr", "Thomson"], "answer": "Bohr"},
    {"question": "The phenomenon where atoms absorb specific wavelengths of light is called:", "urdu_question": "وہ عمل جہاں ایٹم روشنی کی مخصوص طول موج کو جذب کرتے ہیں، کیا کہلاتا ہے؟", "options": ["Emission", "Ionization", "Absorption spectrum", "Refraction"], "answer": "Absorption spectrum"},
    {"question": "In the modern atomic model, electron pathways are often referred to as:", "urdu_question": "جدید جوہری ماڈل میں، الیکٹران کے راستوں کو اکثر کیا کہا جاتا ہے؟", "options": ["Fixed orbits", "Planetary paths", "Probability clouds", "Defined circles"], "answer": "Probability clouds"},
    {"question": "What is the charge of the nucleus of an atom?", "urdu_question": "ایک ایٹم کے نیوکلئس کا چارج کیا ہے؟", "options": ["Negative", "Positive", "Neutral", "Variable"], "answer": "Positive"},
    {"question": "The number of electrons in the valence shell of Carbon (C), atomic number 6, is:", "urdu_question": "کاربن (C) کے ویلنس شیل میں الیکٹرانز کی تعداد کیا ہے، جس کا جوہری عدد 6 ہے؟", "options": ["2", "4", "6", "8"], "answer": "4"},
    {"question": "Who performed the cathode ray experiment?", "urdu_question": "کیتھوڈ رے کا تجربہ کس نے کیا؟", "options": ["Rutherford", "Bohr", "Thomson", "Dalton"], "answer": "Thomson"},
    {"question": "What did the cathode ray experiment lead to the discovery of?", "urdu_question": "کیتھوڈ رے کے تجربے سے کس چیز کی دریافت ہوئی؟", "options": ["Proton", "Neutron", "Electron", "Nucleus"], "answer": "Electron"},
    {"question": "Which of the following is true about isotopes of an element?", "urdu_question": "کسی عنصر کے آاسوٹوپس کے بارے میں درج ذیل میں سے کون سا سچ ہے؟", "options": ["They have different chemical properties", "They have the same number of neutrons", "They have different atomic numbers", "They have similar chemical properties"], "answer": "They have similar chemical properties"},
    {"question": "The concept of 'quanta' or discrete packets of energy was introduced by:", "urdu_question": "توانائی کے 'کوانٹا' یا مجرد پیکٹ کا تصور کس نے پیش کیا؟", "options": ["Einstein", "Bohr", "Planck", "De Broglie"], "answer": "Planck"},
    {"question": "What is the symbol for an alpha particle?", "urdu_question": "الفا ذرہ کی علامت کیا ہے؟", "options": ["α", "β", "γ", "δ"], "answer": "α"},
    {"question": "What is the symbol for a beta particle?", "urdu_question": "بیٹا ذرہ کی علامت کیا ہے؟", "options": ["α", "β", "γ", "δ"], "answer": "β"},
    {"question": "What is the symbol for a gamma ray?", "urdu_question": "گاما رے کی علامت کیا ہے؟", "options": ["α", "β", "γ", "δ"], "answer": "γ"},
    {"question": "The term 'atomic mass' usually refers to the weighted average of the masses of an element's:", "urdu_question": "اصطلاح 'جوہری ماس' عام طور پر ایک عنصر کے کس کے ماس کی وزنی اوسط سے مراد ہے؟", "options": ["Protons", "Neutrons", "Electrons", "Isotopes"], "answer": "Isotopes"},
    {"question": "How many electrons are needed to fill the outermost shell (octet rule) for most atoms?", "urdu_question": "زیادہ تر ایٹموں کے لیے سب سے بیرونی شیل کو بھرنے کے لیے (اوکٹیٹ رول) کتنے الیکٹران کی ضرورت ہوتی ہے؟", "options": ["2", "4", "6", "8"], "answer": "8"},
    {"question": "What happens to electrons when they absorb energy?", "urdu_question": "جب الیکٹران توانائی جذب کرتے ہیں تو کیا ہوتا ہے؟", "options": ["They fall to a lower energy level", "They move to a higher energy level", "They are ejected from the atom", "They become neutrons"], "answer": "They move to a higher energy level"},
    {"question": "The electron capacity of a subshell is given by the formula:", "urdu_question": "ایک سب شیل کی الیکٹران گنجائش کا فارمولا کیا ہے؟", "options": ["2n²", "2(2l+1)", "n²", "2l+1"], "answer": "2(2l+1)"},
    {"question": "Which quantum number describes the shape of an orbital?", "urdu_question": "کون سا کوانٹم نمبر اوربیٹل کی شکل بیان کرتا ہے؟", "options": ["Principal quantum number (n)", "Azimuthal quantum number (l)", "Magnetic quantum number (ml)", "Spin quantum number (ms)"], "answer": "Azimuthal quantum number (l)"},
    {"question": "Which quantum number describes the main energy level of an electron?", "urdu_question": "کون سا کوانٹم نمبر الیکٹران کی اہم توانائی کی سطح بیان کرتا ہے؟", "options": ["Principal quantum number (n)", "Azimuthal quantum number (l)", "Magnetic quantum number (ml)", "Spin quantum number (ms)"], "answer": "Principal quantum number (n)"},
    {"question": "The maximum number of electrons that can be held in an energy level (shell) is given by the formula:", "urdu_question": "ایک توانائی کی سطح (شیل) میں رکھے جانے والے الیکٹرانز کی زیادہ سے زیادہ تعداد کا فارمولا کیا ہے؟", "options": ["2n²", "2(2l+1)", "n²", "2l+1"], "answer": "2n²"},
    {"question": "Atomic models have evolved over time due to new experimental evidence. Which scientist's model was the first to propose a nucleus?", "urdu_question": "نئے تجرباتی شواہد کی وجہ سے ایٹمی ماڈل وقت کے ساتھ ساتھ ارتقاء پذیر ہوئے ہیں۔ کس سائنسدان کے ماڈل نے سب سے پہلے نیوکلئس کی تجویز پیش کی تھی؟", "options": ["Dalton", "Thomson", "Rutherford", "Bohr"], "answer": "Rutherford"},
    {"question": "The phenomenon of splitting of spectral lines in a magnetic field is called:", "urdu_question": "مقناطیسی میدان میں سپیکٹرم کی لکیروں کے تقسیم ہونے کا عمل کیا کہلاتا ہے؟", "options": ["Stark effect", "Zeeman effect", "Photoelectric effect", "Compton effect"], "answer": "Zeeman effect"},
    {"question": "The phenomenon of splitting of spectral lines in an electric field is called:", "urdu_question": "الیکٹرک میدان میں سپیکٹرم کی لکیروں کے تقسیم ہونے کا عمل کیا کہلاتا ہے؟", "options": ["Stark effect", "Zeeman effect", "Photoelectric effect", "Compton effect"], "answer": "Stark effect"},
    {"question": "Which of the following elements has 3 valence electrons?", "urdu_question": "درج ذیل میں سے کس عنصر میں 3 ویلنس الیکٹران ہوتے ہیں؟", "options": ["Boron (B)", "Carbon (C)", "Nitrogen (N)", "Oxygen (O)"], "answer": "Boron (B)"},
    {"question": "The wave nature of electrons explains the existence of:", "urdu_question": "الیکٹران کی موجی نوعیت کس کے وجود کی وضاحت کرتی ہے؟", "options": ["Fixed orbits", "Well-defined paths", "Atomic spectra", "Specific charges"], "answer": "Atomic spectra"},
    {"question": "The concept of discrete energy levels in atoms was a major contribution of:", "urdu_question": "ایٹموں میں مجرد توانائی کی سطحوں کا تصور کس کی ایک بڑی شراکت تھی؟", "options": ["Dalton", "Rutherford", "Bohr", "Thomson"], "answer": "Bohr"},
    {"question": "Which particles are responsible for the chemical properties of an atom?", "urdu_question": "کون سے ذرات ایک ایٹم کی کیمیائی خصوصیات کے ذمہ دار ہیں؟", "options": ["Protons", "Neutrons", "Electrons", "Nucleus"], "answer": "Electrons"},
    {"question": "The average atomic mass of Chlorine (Cl) is 35.5 amu because of its two common:", "urdu_question": "کلورین (Cl) کا اوسط جوہری ماس 35.5 amu ہے کیونکہ اس کے دو عام کیا ہوتے ہیں؟", "options": ["Allotropes", "Isotopes", "Ions", "Isomers"], "answer": "Isotopes"},
    {"question": "The principle that electrons fill orbitals in such a way as to obtain the lowest possible energy is called the:", "urdu_question": "وہ اصول جس کے مطابق الیکٹران اوربیٹلز کو اس طرح بھرتے ہیں کہ کم سے کم ممکنہ توانائی حاصل ہو، کیا کہلاتا ہے؟", "options": ["Pauli Exclusion Principle", "Hund's Rule", "Aufbau Principle", "Heisenberg Uncertainty Principle"], "answer": "Aufbau Principle"},
    {"question": "The atomic number of an element is 17. How many electrons are in its outermost shell?", "urdu_question": "ایک عنصر کا جوہری عدد 17 ہے۔ اس کے سب سے بیرونی شیل میں کتنے الیکٹران ہیں؟", "options": ["2", "5", "7", "8"], "answer": "7"},
    {"question": "What is the shape of a d orbital?", "urdu_question": "ایک d اوربیٹل کی شکل کیا ہے؟", "options": ["Spherical", "Dumbbell", "Cloverleaf", "Complex"], "answer": "Cloverleaf"},
        ];
  // --- State and DOM Elements ---
  let questions = [];
  let current_question_index = 0;
  let score = 0;
  let userName = '';

  const allScreens = document.querySelectorAll('.screen');
  const loginScreen = document.getElementById('login-screen');
  const quizScreen = document.getElementById('quiz-screen');
  const resultsScreen = document.getElementById('results-screen');

  const nameEntry = document.getElementById('name-entry');
  const startQuizBtn = document.getElementById('start-quiz-btn');

  const welcomeText = document.querySelector('.welcome-text');
  const progressLabel = document.getElementById('progress-label');
  const scoreLabel = document.getElementById('score-label');
  const questionEng = document.getElementById('question-eng');
  const questionUrdu = document.getElementById('question-urdu');
  const optionsContainer = document.getElementById('options-container');
  const feedbackLabel = document.getElementById('feedback-label');
  const answerInput = document.getElementById('answer-input');

  const resultsSummary = document.getElementById('results-summary');
  const playAgainBtn = document.getElementById('play-again-btn');
  const mainMenuBtn = document.getElementById('main-menu-btn');

  // --- Functions ---
  function shuffleArray(array) {
    return [...array].sort(() => Math.random() - 0.5);
  }

  function showScreen(screen) {
    allScreens.forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
  }

  function startQuiz() {
    userName = nameEntry.value.trim();
    current_question_index = 0;
    score = 0;

    // shuffle full set
    questions = shuffleArray(questions_data);

    welcomeText.textContent = `Welcome, ${userName}!`;
    scoreLabel.textContent = `Score: ${score}`;

    showScreen(quizScreen);
    displayQuestion();
  }

  function displayQuestion() {
    feedbackLabel.innerHTML = "";
    optionsContainer.innerHTML = "";
    answerInput.value = "";
    answerInput.disabled = false;
    answerInput.focus();

    if (current_question_index < questions.length) {
      const q = questions[current_question_index];
      progressLabel.textContent = `Question: ${current_question_index + 1} / ${questions.length}`;
      questionEng.textContent = q.question;
      questionUrdu.textContent = q.urdu_question;

      shuffleArray(q.options).forEach(option => {
        const div = document.createElement('div');
        div.className = 'option-display';
        div.textContent = option;
        div.addEventListener('click', () => {
          answerInput.value = option;
          checkAnswer();
        });
        optionsContainer.appendChild(div);
      });

      answerInput.dataset.correct = q.answer;
    } else {
      showResults();
    }
  }

  function checkAnswer() {
    const userAnswer = answerInput.value.trim();
    const correctAnswer = answerInput.dataset.correct;

    if (answerInput.disabled) return;
    answerInput.disabled = true;

    if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
      score++;
      feedbackLabel.innerHTML = `<span style="color:green">Correct!</span>`;
    } else {
      feedbackLabel.innerHTML = `<span style="color:red">Wrong!</span> Correct: ${correctAnswer}`;
    }

    scoreLabel.textContent = `Score: ${score}`;
    setTimeout(() => {
      current_question_index++;
      displayQuestion();
    }, 1000);
  }

  function showResults() {
    showScreen(resultsScreen);
    resultsSummary.textContent = `${userName}, your final score is ${score}/${questions.length}`;
  }

  // --- Event Listeners ---
  startQuizBtn.addEventListener('click', startQuiz);
  answerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkAnswer();
  });
  playAgainBtn.addEventListener('click', () => {
    showScreen(loginScreen);
  });
  mainMenuBtn.addEventListener('click', () => {
    showScreen(loginScreen);
  });
});
