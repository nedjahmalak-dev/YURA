import React, { useState } from 'react';
import SlideLayout from './SlideLayout';
import { 
  AlertTriangle, 
  Leaf, 
  Dna, 
  FlaskConical, 
  Handshake, 
  Settings, 
  Package, 
  Gift, 
  Heart, 
  Truck, 
  Users, 
  FileText, 
  Banknote, 
  GraduationCap, 
  UserCheck, 
  Award,
  ArrowUp,
  Target
} from 'lucide-react';

// --- Slide 1: Cover ---
export const SlideCover: React.FC = () => (
  <SlideLayout hideFooter>
    <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
      <div className="flex gap-8 mb-4">
        <div className="w-24 h-24 rounded-full border-2 border-gray-100 flex items-center justify-center bg-gray-50 text-gray-400 font-bold text-xs">شعار الجامعة</div>
        <div className="w-24 h-24 rounded-full border-2 border-gray-100 flex items-center justify-center bg-gray-50 text-gray-400 font-bold text-xs">شعار الحاضنة</div>
      </div>
      
      <div className="space-y-1">
        <p className="text-xl text-text-grey">الجمهورية الجزائرية الديمقراطية الشعبية</p>
        <p className="text-xl text-text-grey">وزارة التعليم العالي والبحث العلمي</p>
      </div>
      
      <div className="my-2">
        <h2 className="text-2xl font-bold text-univ-blue">جامعة عباس لغرور - خنشلة</h2>
        <h3 className="text-xl text-incubator-orange font-medium mt-1">حاضنة الأعمال الجامعية</h3>
      </div>

      <div className="py-4">
        <h1 className="text-6xl font-extrabold text-univ-blue mb-2 tracking-tight">مشروع YURA Solution</h1>
        <p className="text-2xl text-text-dark">مستحضر تجميلي علاجي حيوي بتقنية التخمير الدقيق (Bio-Cosmeceutical)</p>
      </div>

      <div className="grid grid-cols-3 gap-8 w-full max-w-4xl border-t border-gray-100 pt-6 mt-6">
        <div>
          <strong className="block text-univ-blue mb-1">من إعداد الطالب(ة):</strong>
          <span className="text-text-grey">[اكتب اسمك هنا]</span>
        </div>
        <div>
          <strong className="block text-univ-blue mb-1">تحت إشراف الأستاذ:</strong>
          <span className="text-text-grey">[اكتب اسم المشرف هنا]</span>
        </div>
        <div>
          <strong className="block text-univ-blue mb-1">إطار المشروع:</strong>
          <span className="text-text-grey text-sm">القرار الوزاري 1275<br/>(شهادة - مؤسسة ناشئة)</span>
        </div>
      </div>
      
      <div className="absolute bottom-4 left-0 w-full flex justify-between px-12 text-sm text-gray-400">
        <span>السنة الجامعية 2024 / 2025</span>
        <span>YURA Solution</span>
      </div>
    </div>
  </SlideLayout>
);

// --- Slide 2: Problem ---
export const SlideProblem: React.FC<{num: number}> = ({num}) => (
  <SlideLayout slideNumber={num} footerText="عرض تقديمي - حاضنة خنشلة">
    <h2 className="text-4xl font-bold text-univ-blue border-b-2 border-incubator-orange inline-block pb-2 mb-8">
      1. الإشكالية والفجوة السوقية (Problem)
    </h2>
    <div className="grid grid-cols-2 gap-12 h-full">
      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h4 className="text-2xl text-univ-blue font-bold mb-6">نقاط الألم (Pain Points) لدى المستهلك الجزائري</h4>
        <ul className="space-y-6">
          <li className="flex items-start gap-3">
            <AlertTriangle className="w-8 h-8 text-red-500 shrink-0 mt-1" />
            <div>
              <strong className="text-xl text-red-700 block mb-1">الآثار الجانبية للكيميائيات:</strong>
              <p className="text-lg text-gray-600 leading-relaxed">تزايد حالات الحساسية وتضرر الحاجز الجلدي بسبب استخدام الريتينول والمقشرات الكيميائية القاسية دون رقابة.</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <Banknote className="w-8 h-8 text-red-500 shrink-0 mt-1" />
            <div>
              <strong className="text-xl text-red-700 block mb-1">التكلفة المرتفعة للروتين:</strong>
              <p className="text-lg text-gray-600 leading-relaxed">اضطرار المستهلك لشراء 3 منتجات مختلفة (مرطب، سيروم، كريم عين) للحصول على نتيجة كاملة.</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <Leaf className="w-8 h-8 text-red-500 shrink-0 mt-1" />
            <div>
              <strong className="text-xl text-red-700 block mb-1">ضعف فعالية المنتجات الطبيعية:</strong>
              <p className="text-lg text-gray-600 leading-relaxed">"الطبيعي" في السوق المحلي غالباً ما يعني "تقليدي" وبطء في النتائج.</p>
            </div>
          </li>
        </ul>
      </div>
      <div className="flex flex-col justify-center items-center border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 p-8 text-center">
        <AlertTriangle className="w-32 h-32 text-red-500 mb-6 opacity-80" />
        <p className="text-3xl font-medium leading-relaxed text-gray-700">
          "المستهلك يبحث عن <b className="text-univ-blue">فعالية الصيدلية</b> في قالب <b className="text-green-600">طبيعي آمن</b>"
        </p>
      </div>
    </div>
  </SlideLayout>
);

// --- Slide 3: Solution ---
export const SlideSolution: React.FC<{num: number}> = ({num}) => (
  <SlideLayout slideNumber={num} footerText="عرض تقديمي - حاضنة خنشلة">
    <h2 className="text-4xl font-bold text-univ-blue border-b-2 border-incubator-orange inline-block pb-2 mb-6">
      2. الحل المقترح: YURA Solution
    </h2>
    <p className="text-2xl text-gray-700 mb-8">
      كريم حيوي متكامل (All-in-One) يعتمد على تقنية <b className="text-univ-blue">Tri-Active</b>:
    </p>
    
    <div className="grid grid-cols-3 gap-6 mb-8">
      {/* Okra */}
      <div className="bg-white p-6 rounded-lg border-t-4 border-green-600 shadow-sm text-center">
        <div className="flex justify-center mb-4">
          <Leaf className="w-16 h-16 text-green-600" />
        </div>
        <h4 className="text-2xl font-bold text-gray-800 mb-3">البامية (Okra)</h4>
        <p className="text-lg text-gray-600">غنية بالسكريات المتعددة.<br/><b className="text-green-700">بديل طبيعي لحمض الهيالورونيك.</b><br/>النتيجة: ترطيب عميق فوري.</p>
      </div>
      
      {/* Chlorella */}
      <div className="bg-white p-6 rounded-lg border-t-4 border-blue-600 shadow-sm text-center">
        <div className="flex justify-center mb-4">
          <Dna className="w-16 h-16 text-blue-600" />
        </div>
        <h4 className="text-2xl font-bold text-gray-800 mb-3">الكلوريلا (Chlorella)</h4>
        <p className="text-lg text-gray-600">غنية بعامل النمو CGF.<br/><b className="text-blue-700">محفز للكولاجين.</b><br/>النتيجة: شد البشرة وتقليل التجاعيد.</p>
      </div>
      
      {/* Cabbage */}
      <div className="bg-white p-6 rounded-lg border-t-4 border-purple-600 shadow-sm text-center">
        <div className="flex justify-center mb-4">
          <FlaskConical className="w-16 h-16 text-purple-600" />
        </div>
        <h4 className="text-2xl font-bold text-gray-800 mb-3">مخمر الملفوف</h4>
        <p className="text-lg text-gray-600">غني بالأنثوسيانين والبوستبيوتيك.<br/><b className="text-purple-700">مضاد أكسدة قوي.</b><br/>النتيجة: إشراقة وتوازن الميكروبيوم.</p>
      </div>
    </div>

    <div className="bg-blue-50 p-6 rounded-r-lg border-r-8 border-univ-blue flex items-center gap-4">
      <Target className="w-10 h-10 text-univ-blue shrink-0" />
      <p className="text-xl text-gray-700">
        <strong className="text-univ-blue text-2xl ml-2">القيمة المضافة (Value Proposition):</strong>
        منتج واحد يغني عن روتين معقد، آمن للبشرة الحساسة، وذو فعالية مثبتة مخبرياً بفضل التكنولوجيا الحيوية.
      </p>
    </div>
  </SlideLayout>
);

// --- Slide 4: Innovation ---
export const SlideInnovation: React.FC<{num: number}> = ({num}) => (
  <SlideLayout slideNumber={num} footerText="عرض تقديمي - حاضنة خنشلة">
    <h2 className="text-4xl font-bold text-univ-blue border-b-2 border-incubator-orange inline-block pb-2 mb-6">
      3. الجانب الابتكاري والتكنولوجي (Innovation)
    </h2>
    <p className="text-xl text-gray-700 mb-6">
      يكمن الابتكار في <b className="text-univ-blue">بروتوكول التصنيع</b> الذي يدمج التخمير الدقيق مع الاستخلاص البارد (Precision Fermentation):
    </p>

    <div className="overflow-hidden rounded-lg border border-gray-200 mb-8">
      <table className="w-full text-right text-lg">
        <thead className="bg-gray-100 text-univ-blue">
          <tr>
            <th className="p-4 border-b border-gray-200 w-1/4">المرحلة التكنولوجية</th>
            <th className="p-4 border-b border-gray-200">الوصف التقني</th>
            <th className="p-4 border-b border-gray-200">الأثر الابتكاري (Novelty)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          <tr className="bg-white hover:bg-gray-50">
            <td className="p-4 font-bold text-gray-800">1. التخمير (Fermentation)</td>
            <td className="p-4 text-gray-600">تخمير لاهوائي للملفوف باستخدام <i>L. plantarum</i> لمدة 7 أيام.</td>
            <td className="p-4 text-gray-600">تحويل الأنثوسيانين إلى شكل جزيئي دقيق (Micro-molecular) فائق الامتصاص.</td>
          </tr>
          <tr className="bg-white hover:bg-gray-50">
            <td className="p-4 font-bold text-gray-800">2. الاستخلاص (Extraction)</td>
            <td className="p-4 text-gray-600">استخلاص مائي عند 80°C لهلام البامية.</td>
            <td className="p-4 text-gray-600">الحصول على لزوجة طبيعية ({'>'}5000 cP) تغني عن المثبتات الصناعية.</td>
          </tr>
          <tr className="bg-white hover:bg-gray-50">
            <td className="p-4 font-bold text-gray-800">3. الاستحلاب (Emulsification)</td>
            <td className="p-4 text-gray-600">تقنية الطور العكسي عند 40°C.</td>
            <td className="p-4 text-gray-600">حماية عوامل النمو (CGF) الحساسة للحرارة من التفكك.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div className="bg-yellow-50 border border-yellow-200 p-5 rounded-lg flex items-center gap-4">
      <Award className="w-12 h-12 text-incubator-orange shrink-0" />
      <p className="text-xl text-gray-800">
        <strong>الملكية الفكرية (IP):</strong> المشروع قابل للحصول على براءة اختراع في "طريقة تحضير مستحلب تجميلي تآزري من مستخلصات مخمرة".
      </p>
    </div>
  </SlideLayout>
);

// --- Slide 5: Validation ---
export const SlideValidation: React.FC<{num: number}> = ({num}) => {
  const [hoveredHotspot, setHoveredHotspot] = useState<number | null>(null);

  return (
    <SlideLayout slideNumber={num} footerText="عرض تقديمي - حاضنة خنشلة">
      <h2 className="text-4xl font-bold text-univ-blue border-b-2 border-incubator-orange inline-block pb-2 mb-6">
        4. النموذج الأولي والتحقق (Prototype & Validation)
      </h2>
      <div className="grid grid-cols-2 gap-10 h-full">
        <div className="flex flex-col items-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">النتائج المرئية (Interactive Map)</h3>
          
          <div className="relative w-80 h-80 rounded-full border-2 border-gray-200 bg-gray-50 bg-[radial-gradient(#e0e0e0_1px,transparent_1px)] [background-size:20px_20px] flex items-center justify-center shadow-inner">
            <span className="text-gray-300 font-bold text-xl pointer-events-none">خريطة الوجه</span>
            
            {/* Hotspots */}
            {[
              { id: 1, top: '20%', left: '50%', text: 'ترطيب عميق وتقليل خطوط الجفاف' },
              { id: 2, top: '45%', left: '30%', text: 'تفتيح البقع وتوحيد اللون (أنثوسيانين)' },
              { id: 3, top: '45%', left: '70%', text: 'زيادة المرونة والامتلاء (CGF)' },
              { id: 4, top: '75%', left: '50%', text: 'تنعيم الملمس وتقليل الخشونة' },
            ].map((spot) => (
              <div 
                key={spot.id}
                className={`absolute w-8 h-8 rounded-full flex items-center justify-center font-bold text-white cursor-pointer transition-all duration-300 shadow-lg border-2 border-white
                  ${hoveredHotspot === spot.id ? 'bg-univ-blue scale-125 z-20' : 'bg-incubator-orange z-10 hover:scale-110'}
                `}
                style={{ top: spot.top, left: spot.left, transform: 'translate(-50%, -50%)' }}
                onMouseEnter={() => setHoveredHotspot(spot.id)}
                onMouseLeave={() => setHoveredHotspot(null)}
              >
                {spot.id}
                {/* Tooltip */}
                <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 bg-univ-blue text-white text-sm py-2 px-4 rounded whitespace-nowrap shadow-xl transition-opacity duration-300 pointer-events-none
                  ${hoveredHotspot === spot.id ? 'opacity-100' : 'opacity-0'}
                `}>
                  {spot.text}
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-400 mt-4">(حرك الفأرة فوق النقاط)</p>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-6">مؤشرات الأداء المخبرية (KPIs)</h3>
          <p className="mb-4 text-gray-600">مقارنة مع كريم أساسي (Control):</p>
          <ul className="space-y-4">
            <li className="flex justify-between items-center p-4 bg-white border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <span className="text-lg">معدل الترطيب (Corneometer)</span>
              <strong className="text-2xl text-univ-blue flex items-center gap-2">
                +80% <ArrowUp className="w-5 h-5" />
              </strong>
            </li>
            <li className="flex justify-between items-center p-4 bg-white border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <span className="text-lg">المرونة والشد (Cutometer)</span>
              <strong className="text-2xl text-univ-blue flex items-center gap-2">
                +35% <ArrowUp className="w-5 h-5" />
              </strong>
            </li>
            <li className="flex justify-between items-center p-4 bg-white border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <span className="text-lg">الرقم الهيدروجيني (pH)</span>
              <strong className="text-2xl text-green-600">5.5 (مثالي)</strong>
            </li>
            <li className="flex justify-between items-center p-4 bg-white border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <span className="text-lg">الثبات الفيزيائي</span>
              <strong className="text-2xl text-green-600">مستقر (45°C)</strong>
            </li>
          </ul>
        </div>
      </div>
    </SlideLayout>
  );
};

// --- Slide 6: BMC ---
export const SlideBMC: React.FC<{num: number}> = ({num}) => (
  <SlideLayout slideNumber={num} footerText="عرض تقديمي - حاضنة خنشلة">
    <h2 className="text-3xl font-bold text-univ-blue border-b-2 border-incubator-orange inline-block pb-2 mb-4">
      5. نموذج العمل التجاري (Business Model Canvas)
    </h2>
    <div className="grid grid-cols-5 grid-rows-3 gap-3 h-[450px] text-sm">
       {/* KP */}
       <div className="col-span-1 row-span-2 border border-gray-300 p-3 bg-white hover:shadow-md transition-shadow">
          <strong className="block text-univ-blue border-b pb-1 mb-2 flex items-center gap-2"><Handshake className="w-4 h-4"/> الشركاء</strong>
          <ul className="list-disc pr-4 space-y-1 text-gray-600">
            <li>مخابر جامعة خنشلة</li>
            <li>تعاونيات فلاحية</li>
            <li>شركات تغليف</li>
          </ul>
       </div>
       {/* KA */}
       <div className="col-span-1 row-span-1 border border-gray-300 p-3 bg-white hover:shadow-md transition-shadow">
          <strong className="block text-univ-blue border-b pb-1 mb-2 flex items-center gap-2"><Settings className="w-4 h-4"/> الأنشطة</strong>
          <ul className="list-disc pr-4 space-y-1 text-gray-600">
            <li>الإنتاج (تخمير)</li>
            <li>R&D</li>
            <li>تسويق</li>
          </ul>
       </div>
       {/* KR */}
       <div className="col-span-1 row-span-1 border border-gray-300 p-3 bg-white hover:shadow-md transition-shadow">
          <strong className="block text-univ-blue border-b pb-1 mb-2 flex items-center gap-2"><Package className="w-4 h-4"/> الموارد</strong>
          <ul className="list-disc pr-4 space-y-1 text-gray-600">
            <li>مختبر الحاضنة</li>
            <li>براءة الاختراع</li>
          </ul>
       </div>
       {/* VP - Center Highlight */}
       <div className="col-span-1 row-span-2 border-2 border-univ-blue p-3 bg-blue-50 hover:shadow-md transition-shadow">
          <strong className="block text-univ-blue border-b border-univ-blue pb-1 mb-2 flex items-center gap-2"><Gift className="w-4 h-4"/> القيمة المقترحة</strong>
          <ul className="list-disc pr-4 space-y-2 text-gray-700 font-medium">
            <li>كريم 3 في 1 فعال</li>
            <li>مكونات طبيعية 100%</li>
            <li>خالي من الكيماويات</li>
            <li>سعر تنافسي</li>
          </ul>
       </div>
       {/* CR */}
       <div className="col-span-1 row-span-1 border border-gray-300 p-3 bg-white hover:shadow-md transition-shadow">
          <strong className="block text-univ-blue border-b pb-1 mb-2 flex items-center gap-2"><Heart className="w-4 h-4"/> العلاقات</strong>
          <ul className="list-disc pr-4 space-y-1 text-gray-600">
            <li>Social Media</li>
            <li>استشارات أونلاين</li>
          </ul>
       </div>
       {/* CH */}
       <div className="col-span-1 row-span-1 border border-gray-300 p-3 bg-white hover:shadow-md transition-shadow">
          <strong className="block text-univ-blue border-b pb-1 mb-2 flex items-center gap-2"><Truck className="w-4 h-4"/> القنوات</strong>
          <ul className="list-disc pr-4 space-y-1 text-gray-600">
            <li>موقع إلكتروني</li>
            <li>صيدليات</li>
          </ul>
       </div>
       {/* CS */}
       <div className="col-span-1 row-span-2 border border-gray-300 p-3 bg-white hover:shadow-md transition-shadow">
          <strong className="block text-univ-blue border-b pb-1 mb-2 flex items-center gap-2"><Users className="w-4 h-4"/> العملاء</strong>
          <ul className="list-disc pr-4 space-y-1 text-gray-600">
            <li>النساء والرجال (25-45)</li>
            <li>محبي المنتجات Bio</li>
            <li>البشرة الحساسة</li>
          </ul>
       </div>
       {/* Cost */}
       <div className="col-span-2 row-span-1 border border-gray-300 p-3 bg-white hover:shadow-md transition-shadow">
          <strong className="block text-univ-blue border-b pb-1 mb-2 flex items-center gap-2"><FileText className="w-4 h-4"/> التكاليف</strong>
          <span className="text-gray-600">مواد أولية، تغليف، تسويق، رواتب، بحث وتطوير.</span>
       </div>
       {/* Revenue */}
       <div className="col-span-3 row-span-1 border border-gray-300 p-3 bg-white hover:shadow-md transition-shadow">
          <strong className="block text-univ-blue border-b pb-1 mb-2 flex items-center gap-2"><Banknote className="w-4 h-4"/> الإيرادات</strong>
          <span className="text-gray-600">بيع مباشر (عبوات 50مل)، اشتراكات شهرية (Refill)، ترخيص التكنولوجيا (Licensing).</span>
       </div>
    </div>
  </SlideLayout>
);

// --- Slide 7: Market ---
export const SlideMarket: React.FC<{num: number}> = ({num}) => (
  <SlideLayout slideNumber={num} footerText="عرض تقديمي - حاضنة خنشلة">
    <h2 className="text-4xl font-bold text-univ-blue border-b-2 border-incubator-orange inline-block pb-2 mb-8">
      6. دراسة السوق والميزة التنافسية
    </h2>
    <div className="grid grid-cols-2 gap-12">
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-6">حجم السوق المستهدف</h3>
        <div className="space-y-6">
          <div className="p-4 bg-gray-50 rounded-lg border-r-4 border-blue-200">
            <strong className="block text-lg text-univ-blue mb-1">السوق الكلي (TAM)</strong>
            <p className="text-gray-600">سوق مستحضرات التجميل الطبيعية في الجزائر (في نمو مستمر &gt; 8% سنوياً).</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg border-r-4 border-blue-400">
            <strong className="block text-lg text-univ-blue mb-1">السوق المتاح (SAM)</strong>
            <p className="text-gray-600">الصيدليات وشبه الصيدليات في منطقة الشرق الجزائري.</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg border-r-4 border-blue-600">
            <strong className="block text-lg text-univ-blue mb-1">السوق المستهدف (SOM)</strong>
            <p className="text-gray-600">1500 عميل في السنة الأولى (ولاية خنشلة وما جاورها).</p>
          </div>
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-6">الميزة التنافسية</h3>
        <table className="w-full text-lg shadow-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border text-right">المعيار</th>
              <th className="p-3 border text-right bg-blue-50 text-univ-blue">YURA</th>
              <th className="p-3 border text-right">العالمية</th>
              <th className="p-3 border text-right">التقليدية</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 border font-bold">الأساس العلمي</td>
              <td className="p-3 border bg-blue-50 text-green-600 font-bold">مبتكر (تخمير)</td>
              <td className="p-3 border text-green-600">عالي</td>
              <td className="p-3 border text-red-500">منخفض</td>
            </tr>
            <tr>
              <td className="p-3 border font-bold">السعر</td>
              <td className="p-3 border bg-blue-50 text-green-600 font-bold">مدروس (محلّي)</td>
              <td className="p-3 border text-red-500">مرتفع جداً</td>
              <td className="p-3 border text-green-600">منخفض</td>
            </tr>
            <tr>
              <td className="p-3 border font-bold">السلامة</td>
              <td className="p-3 border bg-blue-50 text-green-600 font-bold">عالية (pH)</td>
              <td className="p-3 border">متوسطة</td>
              <td className="p-3 border text-red-500">غير مضمونة</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </SlideLayout>
);

// --- Slide 8: Financials ---
export const SlideFinancials: React.FC<{num: number}> = ({num}) => (
  <SlideLayout slideNumber={num} footerText="عرض تقديمي - حاضنة خنشلة">
    <h2 className="text-4xl font-bold text-univ-blue border-b-2 border-incubator-orange inline-block pb-2 mb-8">
      7. الجدوى المالية وخارطة الطريق
    </h2>
    <div className="grid grid-cols-2 gap-12">
      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h4 className="text-2xl font-bold text-univ-blue mb-6">المؤشرات المالية (Highlights)</h4>
        <ul className="space-y-4 text-lg">
          <li className="flex justify-between border-b pb-2">
            <span>سعر التكلفة للوحدة:</span>
            <span className="font-bold text-gray-700">تقدير أولي [X] دج</span>
          </li>
          <li className="flex justify-between border-b pb-2">
            <span>سعر البيع المقترح:</span>
            <span className="font-bold text-green-600">[Y] دج (هامش {'>'} 60%)</span>
          </li>
          <li className="flex justify-between border-b pb-2">
            <span>نقطة التعادل (Break-even):</span>
            <span className="font-bold text-gray-700">الشهر الثامن</span>
          </li>
          <li className="pt-2">
            <strong>التمويل المطلوب:</strong> إطلاق الدفعة الأولى وتسجيل العلامة.
          </li>
        </ul>
      </div>
      <div>
        <h4 className="text-2xl font-bold text-gray-800 mb-6">الجدول الزمني (Timeline)</h4>
        <div className="relative border-r-4 border-gray-200 mr-4 space-y-8 pr-8">
          <div className="relative">
            <div className="absolute -right-[41px] top-0 w-6 h-6 rounded-full bg-univ-blue border-4 border-white shadow"></div>
            <strong className="text-univ-blue text-xl block">Q1 2025</strong>
            <p className="text-gray-600">مناقشة المذكرة، الحصول على علامة "لابل"، تسجيل براءة الاختراع.</p>
          </div>
          <div className="relative">
            <div className="absolute -right-[41px] top-0 w-6 h-6 rounded-full bg-incubator-orange border-4 border-white shadow"></div>
            <strong className="text-incubator-orange text-xl block">Q2 2025</strong>
            <p className="text-gray-600">إنشاء المؤسسة الناشئة، إطلاق الإنتاج التجريبي (Pilot Batch).</p>
          </div>
          <div className="relative">
            <div className="absolute -right-[41px] top-0 w-6 h-6 rounded-full bg-gray-400 border-4 border-white shadow"></div>
            <strong className="text-gray-500 text-xl block">Q3 2025</strong>
            <p className="text-gray-600">التسويق الرقمي وتوزيع المنتج في نقاط البيع المعتمدة.</p>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- Slide 9: Team ---
export const SlideTeam: React.FC<{num: number}> = ({num}) => (
  <SlideLayout slideNumber={num} footerText="عرض تقديمي - حاضنة خنشلة">
    <div className="flex flex-col h-full items-center justify-center text-center">
      <h2 className="text-4xl font-bold text-univ-blue mb-10">فريق العمل والرؤية المستقبلية</h2>
      
      <div className="flex justify-center gap-16 mb-12 w-full">
        <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 w-1/3 hover:shadow-lg transition-shadow">
          <GraduationCap className="w-16 h-16 text-univ-blue mx-auto mb-4" />
          <h4 className="text-2xl font-bold mb-2">حامل(ة) المشروع</h4>
          <p className="text-gray-500 mb-4">تخصص: بيوتكنولوجيا/كيمياء</p>
          <p className="text-gray-700"><strong>الدور:</strong> تطوير المنتج، الإدارة، والتسويق.</p>
        </div>
        
        <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 w-1/3 hover:shadow-lg transition-shadow">
          <UserCheck className="w-16 h-16 text-univ-blue mx-auto mb-4" />
          <h4 className="text-2xl font-bold mb-2">المشرف(ة)</h4>
          <p className="text-gray-500 mb-4">أستاذ محاضر</p>
          <p className="text-gray-700"><strong>الدور:</strong> التوجيه العلمي، الاستشارات التقنية، وضمان الجودة.</p>
        </div>
      </div>

      <div className="max-w-4xl">
        <h3 className="text-3xl text-incubator-orange font-bold mb-4">"YURA Solution: الطبيعة، العلم، والجمال في عبوة واحدة"</h3>
        <p className="text-xl text-gray-600 leading-relaxed">
          نطمح لأن نكون الشركة الرائدة في مجال مستحضرات التجميل الحيوية (Bio-Cosmeceuticals) في الجزائر، معتمدين على مواردنا المحلية وكفاءاتنا العلمية.
        </p>
      </div>
    </div>
  </SlideLayout>
);

// --- Slide 10: References ---
export const SlideReferences: React.FC<{num: number}> = ({num}) => (
  <SlideLayout slideNumber={num} footerText="عرض تقديمي - حاضنة خنشلة">
    <h2 className="text-4xl font-bold text-univ-blue border-b-2 border-incubator-orange inline-block pb-2 mb-8">
      المراجع العلمية (References)
    </h2>
    <div className="flex-1">
      <ul className="text-lg text-gray-600 space-y-6 ltr text-left font-sans" dir="ltr">
        <li><strong>[1] Okra Polysaccharides:</strong> Gemede, H. F., et al. (2015). Mucilage from <i>Abelmoschus esculentus</i>: A Potential Functional Ingredient. <i>Journal of Food Science</i>.</li>
        <li><strong>[2] Chlorella CGF:</strong> Panahi, Y., et al. (2016). <i>Chlorella vulgaris</i>: A Multifunctional Dietary Supplement with Diverse Medicinal Properties. <i>Current Pharmaceutical Design</i>.</li>
        <li><strong>[3] Fermentation Efficacy:</strong> Lee, J., et al. (2017). Anthocyanin-rich red cabbage extract attenuates skin inflammation. <i>Journal of Medicinal Food</i>.</li>
        <li><strong>[4] Formulation Stability:</strong> Tadros, T.F. (2004). Application of rheology for assessment and prediction of the long-term physical stability of emulsions.</li>
      </ul>
      
      <div className="mt-20 text-center space-y-4">
        <h1 className="text-5xl font-bold text-univ-blue">شكراً لإصغائكم</h1>
        <p className="text-2xl text-gray-500">هل لديكم أسئلة؟</p>
        <p className="text-xl text-incubator-orange font-bold">YURA Solution</p>
      </div>
    </div>
  </SlideLayout>
);