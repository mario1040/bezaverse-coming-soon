export const dynamic = 'force-static' // السطر ده هو اللي هيحل المشكلة
import { MetadataRoute } from 'next'

// تعريف الدومين الأساسي كمتغير عشان لو حبيت تستخدمه في صفحات كتير الكود يبقى نظيف
const BASE_URL = 'https://bezaverse.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      // استخدام toISOString بيطلع التاريخ بالفورمات القياسي اللي عناكب جوجل بتفضله
      lastModified: new Date().toISOString(),
      // غيرناها لـ weekly عشان نقول لجوجل "إحنا موقع جديد وبنحدث باستمرار، تعالى زورنا كل أسبوع"
      changeFrequency: 'weekly', 
      priority: 1.0, // أعلى أهمية
    },
    // لما تجهز الصفحات دي، شيل علامات التعليق (//) من عليها
    /*
    {
      url: `${BASE_URL}/services`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly',
      priority: 0.9, // صفحة الخدمات مهمة جداً للـ SEO
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    */
  ]
}