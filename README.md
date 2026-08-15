# E-ticarət Tətbiqi (Auth + Qlobal State)
Mock autentifikasiya,qorunan route-lar,qlobal state idarəetməsi,validasiyalı formlar və mock API-yə qarşı CRUD əməliyyatları olan tam funksiyalı React tətbiqi.

## Layihənin qısa təsviri
React (Vite) ilə yaradılmış e-ticarət tətbiqi.İstifadəçi login olub məhsulları görür,səbətə əlavə edir,admin panelində məhsulları idarə edir.Login olmadan qorunan səhifələrə (Məhsullar,Səbət,Admin) girmək mümkün deyil-istifadəçi avtomatik login səhifəsinə yönləndirilir.Sessiya səhifə yenilənəndə itmir,token vaxtı bitəndə isə istifadəçi avtomatik çıxış etdirilir.

## İstifadə olunan texnologiyalar
- React 19 (Vite ilə qurulub)
- React Router (naviqasiya,qorunan route-lar)
- Context API + useReducer (qlobal state-səbət)
- json-server (mock backend,CRUD əməliyyatları üçün)
- React Hooks (useState,useEffect,custom hook-lar:useProducts)
- CSS3 (responsiv dizayn)

## Xüsusiyyətlər
- React Router ilə naviqasiya,protected route-lar login olmayan istifadəçini /login-ə yönləndirir
- Mock autentifikasiya axını:login formu,token localStorage-da saxlanılır,logout,refresh-də sessiya qorunur
- Token expiration simulyasiyası:token vaxtı bitdikdə istifadəçi avtomatik logout edilib login səhifəsinə yönləndirilir
- Qlobal state idarəetməsi Context API və useReducer ilə (səbət:əlavə et,sil,miqdar dəyiş,təmizlə)
- Login formunda manual validasiya (email formatı,şifrə uzunluğu,blur əsaslı xəta göstərilməsi)
- Mock API-yə (json-server) qarşı CRUD əməliyyatları,optimistic UI ilə (dəyişiklik server cavabını gözləmədən dərhal ekranda göstərilir,xəta olarsa geri qaytarılır)
- Error Boundary-sınan komponent bütün tətbiqi çökdürmür,digər səhifələr işləməyə davam edir
- Feature-based qovluq strukturu (features/auth,features/cart,features/products)
- Admin və müştəri fəaliyyətləri ayrı səhifələrdə (Admin-CRUD, Products-yalnız görüntüləmə və səbətə əlavə)

## Ekran görüntüləri
<img width="1000" alt="Login səhifəsi" src="https://github.com/user-attachments/assets/b2ef6322-4b31-40c0-94fa-e246ef444443" />
<img width="1000" alt="Məhsullar səhifəsi" src="https://github.com/user-attachments/assets/57ab8c7c-d009-4d12-a3c6-c607990fb724" />
<img width="800" alt="Admin paneli" src="https://github.com/user-attachments/assets/ef14d298-e6d6-4fec-9e60-50785f1b10de" />
<img width="1000" alt="Səbət səhifəsi" src="https://github.com/user-attachments/assets/77b5dd8f-caab-48ed-bd6a-92ff7af6c32e" />

## Canlı demo
**Canlı sayt:** https://ecommerce-app-seven-orpin.vercel.app/
**API (backend):** https://ecommerce-app-vfmw.onrender.com

