// kcal, protein, carbohydrates, fat per 100 g; estimated PLN per kg
const foods={chleb:[245,9,45,3,12],jajka:[143,13,1,10,22],twaróg:[133,19,4,5,22],skyr:[65,11,4,0.5,18],banan:[89,1,23,0.3,7],jabłko:[52,0.3,14,0.2,5],orzechy:[600,20,15,53,40],kurczak:[110,23,0,2,25],indyk:[145,20,0,7,30],ryż:[350,7,78,1,10],kasza:[345,12,70,3,12],makaron:[350,13,68,3,12],ziemniaki:[77,2,17,0.1,4],brokuły:[34,3,7,0.4,14],marchew:[41,1,10,0.2,4],papryka:[31,1,6,0.3,14],ogórek:[15,1,3,0.1,10],pomidor:[18,1,4,0.2,12],pieczarki:[22,3,3,0.3,12],szpinak:[23,3,4,0.4,14],olej:[884,0,0,100,12],passata:[30,1.5,5,0.2,9],tortilla:[310,8,52,8,30],ciecierzyca:[130,7,20,3,15],jogurt:[60,4,5,2,10],kakao:[300,20,15,20,60],czekolada:[550,7,45,38,50],maliny:[45,1,10,0.5,25],mąka:[350,10,73,1,5],mleko:[50,3.4,5,2,4],ser:[350,25,1,27,35]};
const recipes=[
['s','Kanapki z jajkiem i twarogiem',{chleb:140,jajka:100,twaróg:100,ogórek:100},'Ugotuj jajka 9 minut. Rozgnieć z twarogiem, dopraw i podaj z pieczywem i ogórkiem.',12],
['s','Omlet pieczarkowy',{jajka:150,pieczarki:150,szpinak:50,chleb:110,olej:8,ser:25},'Podsmaż warzywa, wlej roztrzepane jajka, dodaj ser i smaż pod przykryciem do ścięcia. Podaj z chlebem.',12],
['s','Placuszki twarogowe',{twaróg:150,banan:120,jajka:50,mąka:65,olej:5},'Rozgnieć banana, wymieszaj z resztą składników i smaż małe placuszki z obu stron.',15],
['s','Twaróg z owocami i orzechami',{twaróg:200,banan:150,jabłko:150,orzechy:25},'Pokrój owoce i wymieszaj z twarogiem oraz orzechami.',5],
['s','Tortilla jajeczna',{tortilla:90,jajka:100,ser:30,papryka:100,olej:5},'Usmaż jajka z papryką, dodaj ser i zawiń w tortillę.',10],
['o','Kurczak z kaszą i brokułami',{kurczak:220,kasza:120,brokuły:200,marchew:100,olej:15},'Ugotuj kaszę. Kurczaka pokrój i usmaż na oleju do pełnego ugotowania. Warzywa ugotuj na parze lub w wodzie.',20],
['o','Kurczak pieczarkowo-jogurtowy',{kurczak:220,ryż:120,pieczarki:200,jogurt:100,olej:15},'Ugotuj ryż. Usmaż kurczaka i pieczarki, zdejmij z ognia i dodaj jogurt. Dopraw czosnkiem.',20],
['o','Pulpeciki z indyka',{indyk:220,ryż:110,passata:200,marchew:150,olej:10},'Uformuj małe pulpety, obsmaż i duś w passacie z marchewką do pełnego ugotowania. Podaj z ryżem.',25],
['o','Makaron ze szpinakiem',{kurczak:220,makaron:120,szpinak:150,jogurt:100,olej:15},'Ugotuj makaron. Usmaż kurczaka, dodaj szpinak, a po zdjęciu z ognia jogurt. Wymieszaj.',20],
['o','Kurczak z ziemniakami i warzywami',{kurczak:250,ziemniaki:500,brokuły:200,olej:20},'Ugotuj ziemniaki i brokuły. Kurczaka usmaż z ziołami do pełnego ugotowania.',25],
['k','Sałatka z ciecierzycą',{ciecierzyca:180,kasza:60,papryka:100,ogórek:100,jogurt:70,olej:8},'Ugotuj kaszę, ostudź i wymieszaj z odsączoną ciecierzycą, warzywami i jogurtem.',15],
['k','Tortilla z kurczakiem',{tortilla:80,kurczak:150,papryka:100,ogórek:100,jogurt:70,olej:5},'Usmaż kurczaka, pokrój warzywa, dodaj jogurt z czosnkiem i zawiń.',15],
['k','Twarożek warzywny',{twaróg:200,chleb:100,pomidor:150,ogórek:100},'Rozgnieć twaróg, dopraw i podaj z warzywami i chlebem.',5],
['k','Sałatka makaronowa',{makaron:80,kurczak:130,papryka:100,jogurt:80,olej:5},'Ugotuj makaron, usmaż kurczaka, ostudź i wymieszaj z warzywami oraz jogurtem.',20],
['d','Skyr czekoladowo-bananowy',{skyr:200,banan:120,kakao:10,orzechy:15},'Rozgnieć banana i wymieszaj ze skyrem, kakao i orzechami.',3],
['d','Skyr z malinami i czekoladą',{skyr:200,maliny:150,czekolada:20},'Rozmroź maliny w lodówce, dodaj skyr i posiekaną czekoladę.',3],
['d','Deser jabłkowo-orzechowy',{skyr:200,jabłko:180,orzechy:25},'Pokrój jabłko, dodaj skyr, orzechy i cynamon.',3]];
