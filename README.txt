RULAREA PROGRAMULUI:
1. Trebuie sa dam run la site, atat la partea de backend cat si frontend
2. Pentru rularea frontend se deschide un terminal, apoi se da comanda "cd frontend", dupa comanda "npm run dev"
3. Pentru rularea backend se deschide alt terminal, apoi se da comanda "cd backend", dupa comanda "dotnet run"
4. Bucura-te de site!!!!

CE TASK-URI AM FACUT
Eu zic că am realizat o mare parte din cerințele cerute. Pe partea de frontend am implementat homepage-ul, pagina de sign 
in (unde am adăugat și opțiunea de forgot password), pagina de sign up, pagina de profil, un footer, un search bar 
interactiv și un navbar care se modifică în funcție de starea utilizatorului, dacă este logat sau nu.

Pe partea de backend am creat mai multe endpoint-uri. Am făcut un endpoint pentru sign up, unde verific în mare parte dacă 
datele introduse sunt valide, ofer utilizatorului feedback și apoi trimit datele în baza de date, parola fiind salvată 
criptat. Pentru sign in am realizat un endpoint care preia datele din bază și verifică dacă sunt valide. De asemenea, am 
creat un endpoint pentru search bar, astfel încât să pot căuta utilizatorii platformei, și unul pentru vizualizarea 
videoclipurilor pe pagina de profil. Din păcate nu am reușit să fac și partea de upload, dar dacă videoclipurile sunt 
încărcate manual, ele pot fi văzute fără probleme pe profil.

Partea de frontend am abordat-o exact ca la workshop. La începutul acestei probe aveam zero cunoștințe despre CSS, așa 
că am învățat mai în profunzime cum să folosesc flexbox, grid și cum să stilez toate componentele. Pot să spun că aproape 
tot ce am creat este nou învățat, nu doar copiat (în proporție de 95%, mai sunt și unele lucruri pe care nu le înțeleg 
wink). Am învățat o mare parte din React și funcțiile importante ale aplicației, dar și puțin Java, deși, ca să fiu 
sincer, nu știu exact dacă este același lucru cu React. Un lucru important pe care îl menționez este partea de rutare a 
paginilor: mi-a luat ceva mai mult până am reușit să găsesc o resursă bună, dar într-un final am găsit și am înțeles cam 
tot ce are de oferit rutarea din React.

Pe partea de backend am ales să folosesc C#, fiind familiarizat cu el de când programam în Unity, deci mi-a fost mult mai 
ușor să îl folosesc decât JavaScript. De exemplu, când a trebuit să trimit datele prin record (nu știu dacă este la fel și 
în JS), mi-a fost destul de simplu, fiind similare cu componentele din Unity, iar în general backend-ul a fost mai ușor 
de abordat datorită acestor similarități. Un bun ajutor a fost și tatăl meu, care a lucrat în domeniu și mi-a oferit 
resursele folosite de el. Totuși, o bună parte din ce am făcut aici este complet nou învățată, pentru că nu știam mai 
nimic când m-am apucat. La început am fost puțin confuz legat de ce se trimite, cum se trimit datele, cum discută 
serverele între ele și cum e cu acel PORT, dar într-un final am citit și am aflat cum stă treaba cu fiecare.