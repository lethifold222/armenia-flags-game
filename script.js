// Game Data - Countries by Continent with Armenian names
const countriesData = {
    europe: [
        {
            name: "Հայաստան",
            capital: "Երևան",
            flag: "https://flagcdn.com/w320/am.png",
            symbol: "🏔️",
            audio: "Հայաստան, մայրաքաղաք Երևան"
        },
        {
            name: "Ռուսաստան",
            capital: "Մոսկվա",
            flag: "https://flagcdn.com/w320/ru.png",
            symbol: "🐻",
            audio: "Ռուսաստան, մայրաքաղաք Մոսկվա"
        },
        {
            name: "Գերմանիա",
            capital: "Բեռլին",
            flag: "https://flagcdn.com/w320/de.png",
            symbol: "🍺",
            audio: "Գերմանիա, մայրաքաղաք Բեռլին"
        },
        {
            name: "Ֆրանսիա",
            capital: "Փարիզ",
            flag: "https://flagcdn.com/w320/fr.png",
            symbol: "🗼",
            audio: "Ֆրանսիա, մայրաքաղաք Փարիզ"
        },
        {
            name: "Իտալիա",
            capital: "Հռոմ",
            flag: "https://flagcdn.com/w320/it.png",
            symbol: "🍕",
            audio: "Իտալիա, մայրաքաղաք Հռոմ"
        },
        {
            name: "Իսպանիա",
            capital: "Մադրիդ",
            flag: "https://flagcdn.com/w320/es.png",
            symbol: "🐂",
            audio: "Իսպանիա, մայրաքաղաք Մադրիդ"
        },
        {
            name: "Մեծ Բրիտանիա",
            capital: "Լոնդոն",
            flag: "https://flagcdn.com/w320/gb.png",
            symbol: "👑",
            audio: "Մեծ Բրիտանիա, մայրաքաղաք Լոնդոն"
        },
        {
            name: "Նիդերլանդներ",
            capital: "Ամստերդամ",
            flag: "https://flagcdn.com/w320/nl.png",
            symbol: "🌷",
            audio: "Նիդերլանդներ, մայրաքաղաք Ամստերդամ"
        },
        {
            name: "Բելգիա",
            capital: "Բրյուսել",
            flag: "https://flagcdn.com/w320/be.png",
            symbol: "🍫",
            audio: "Բելգիա, մայրաքաղաք Բրյուսել"
        },
        {
            name: "Շվեյցարիա",
            capital: "Բեռն",
            flag: "https://flagcdn.com/w320/ch.png",
            symbol: "⛰️",
            audio: "Շվեյցարիա, մայրաքաղաք Բեռն"
        },
        {
            name: "Ավստրիա",
            capital: "Վիեննա",
            flag: "https://flagcdn.com/w320/at.png",
            symbol: "🎵",
            audio: "Ավստրիա, մայրաքաղաք Վիեննա"
        },
        {
            name: "Շվեդիա",
            capital: "Ստոկհոլմ",
            flag: "https://flagcdn.com/w320/se.png",
            symbol: "🦌",
            audio: "Շվեդիա, մայրաքաղաք Ստոկհոլմ"
        },
        {
            name: "Նորվեգիա",
            capital: "Օսլո",
            flag: "https://flagcdn.com/w320/no.png",
            symbol: "🐟",
            audio: "Նորվեգիա, մայրաքաղաք Օսլո"
        },
        {
            name: "Դանիա",
            capital: "Կոպենհագեն",
            flag: "https://flagcdn.com/w320/dk.png",
            symbol: "🧜‍♀️",
            audio: "Դանիա, մայրաքաղաք Կոպենհագեն"
        },
        {
            name: "Ֆինլանդիա",
            capital: "Հելսինկի",
            flag: "https://flagcdn.com/w320/fi.png",
            symbol: "🎿",
            audio: "Ֆինլանդիա, մայրաքաղաք Հելսինկի"
        },
        {
            name: "Լեհաստան",
            capital: "Վարշավա",
            flag: "https://flagcdn.com/w320/pl.png",
            symbol: "🥟",
            audio: "Լեհաստան, մայրաքաղաք Վարշավա"
        },
        {
            name: "Չեխիա",
            capital: "Պրահա",
            flag: "https://flagcdn.com/w320/cz.png",
            symbol: "🍺",
            audio: "Չեխիա, մայրաքաղաք Պրահա"
        },
        {
            name: "Հունգարիա",
            capital: "Բուդապեշտ",
            flag: "https://flagcdn.com/w320/hu.png",
            symbol: "🌶️",
            audio: "Հունգարիա, մայրաքաղաք Բուդապեշտ"
        },
        {
            name: "Ռումինիա",
            capital: "Բուխարեստ",
            flag: "https://flagcdn.com/w320/ro.png",
            symbol: "🏰",
            audio: "Ռումինիա, մայրաքաղաք Բուխարեստ"
        },
        {
            name: "Բուլղարիա",
            capital: "Սոֆիա",
            flag: "https://flagcdn.com/w320/bg.png",
            symbol: "🌹",
            audio: "Բուլղարիա, մայրաքաղաք Սոֆիա"
        },
        {
            name: "Հունաստան",
            capital: "Աթենք",
            flag: "https://flagcdn.com/w320/gr.png",
            symbol: "🏛️",
            audio: "Հունաստան, մայրաքաղաք Աթենք"
        },
        {
            name: "Թուրքիա",
            capital: "Անկարա",
            flag: "https://flagcdn.com/w320/tr.png",
            symbol: "🌙",
            audio: "Թուրքիա, մայրաքաղաք Անկարա"
        },
        {
            name: "Ուկրաինա",
            capital: "Կիև",
            flag: "https://flagcdn.com/w320/ua.png",
            symbol: "🌻",
            audio: "Ուկրաինա, մայրաքաղաք Կիև"
        },
        {
            name: "Բելառուս",
            capital: "Մինսկ",
            flag: "https://flagcdn.com/w320/by.png",
            symbol: "🥔",
            audio: "Բելառուս, մայրաքաղաք Մինսկ"
        },
        {
            name: "Լիտվա",
            capital: "Վիլնյուս",
            flag: "https://flagcdn.com/w320/lt.png",
            symbol: "🌾",
            audio: "Լիտվա, մայրաքաղաք Վիլնյուս"
        },
        {
            name: "Լատվիա",
            capital: "Ռիգա",
            flag: "https://flagcdn.com/w320/lv.png",
            symbol: "🌲",
            audio: "Լատվիա, մայրաքաղաք Ռիգա"
        },
        {
            name: "Էստոնիա",
            capital: "Տալլին",
            flag: "https://flagcdn.com/w320/ee.png",
            symbol: "🌲",
            audio: "Էստոնիա, մայրաքաղաք Տալլին"
        },
        {
            name: "Իռլանդիա",
            capital: "Դուբլին",
            flag: "https://flagcdn.com/w320/ie.png",
            symbol: "🍀",
            audio: "Իռլանդիա, մայրաքաղաք Դուբլին"
        },
        {
            name: "Պորտուգալիա",
            capital: "Լիսաբոն",
            flag: "https://flagcdn.com/w320/pt.png",
            symbol: "🐟",
            audio: "Պորտուգալիա, մայրաքաղաք Լիսաբոն"
        },
        {
            name: "Լյուքսեմբուրգ",
            capital: "Լյուքսեմբուրգ",
            flag: "https://flagcdn.com/w320/lu.png",
            symbol: "🏰",
            audio: "Լյուքսեմբուրգ, մայրաքաղաք Լյուքսեմբուրգ"
        },
        {
            name: "Մալթա",
            capital: "Վալետա",
            flag: "https://flagcdn.com/w320/mt.png",
            symbol: "⛪",
            audio: "Մալթա, մայրաքաղաք Վալետա"
        },
        {
            name: "Կիպրոս",
            capital: "Նիկոսիա",
            flag: "https://flagcdn.com/w320/cy.png",
            symbol: "🌊",
            audio: "Կիպրոս, մայրաքաղաք Նիկոսիա"
        },
        {
            name: "Սլովակիա",
            capital: "Բրատիսլավա",
            flag: "https://flagcdn.com/w320/sk.png",
            symbol: "🏔️",
            audio: "Սլովակիա, մայրաքաղաք Բրատիսլավա"
        },
        {
            name: "Սլովենիա",
            capital: "Լյուբլյանա",
            flag: "https://flagcdn.com/w320/si.png",
            symbol: "🏔️",
            audio: "Սլովենիա, մայրաքաղաք Լյուբլյանա"
        },
        {
            name: "Խորվաթիա",
            capital: "Զագրեբ",
            flag: "https://flagcdn.com/w320/hr.png",
            symbol: "🏖️",
            audio: "Խորվաթիա, մայրաքաղաք Զագրեբ"
        },
        {
            name: "Սերբիա",
            capital: "Բելգրադ",
            flag: "https://flagcdn.com/w320/rs.png",
            symbol: "🏰",
            audio: "Սերբիա, մայրաքաղաք Բելգրադ"
        },
        {
            name: "Բոսնիա և Հերցեգովինա",
            capital: "Սարաևո",
            flag: "https://flagcdn.com/w320/ba.png",
            symbol: "🏔️",
            audio: "Բոսնիա և Հերցեգովինա, մայրաքաղաք Սարաևո"
        },
        {
            name: "Չեռնոգորիա",
            capital: "Պոդգորիցա",
            flag: "https://flagcdn.com/w320/me.png",
            symbol: "🏔️",
            audio: "Չեռնոգորիա, մայրաքաղաք Պոդգորիցա"
        },
        {
            name: "Ալբանիա",
            capital: "Տիրանա",
            flag: "https://flagcdn.com/w320/al.png",
            symbol: "🦅",
            audio: "Ալբանիա, մայրաքաղաք Տիրանա"
        },
        {
            name: "Հյուսիսային Մակեդոնիա",
            capital: "Սկոպիե",
            flag: "https://flagcdn.com/w320/mk.png",
            symbol: "☀️",
            audio: "Հյուսիսային Մակեդոնիա, մայրաքաղաք Սկոպիե"
        }
    ],
    asia: [
        {
            name: "Չինաստան",
            capital: "Պեկին",
            flag: "https://flagcdn.com/w320/cn.png",
            symbol: "🐉",
            audio: "Չինաստան, մայրաքաղաք Պեկին"
        },
        {
            name: "Ճապոնիա",
            capital: "Տոկիո",
            flag: "https://flagcdn.com/w320/jp.png",
            symbol: "🌸",
            audio: "Ճապոնիա, մայրաքաղաք Տոկիո"
        },
        {
            name: "Հնդկաստան",
            capital: "Նյու Դելի",
            flag: "https://flagcdn.com/w320/in.png",
            symbol: "🐘",
            audio: "Հնդկաստան, մայրաքաղաք Նյու Դելի"
        },
        {
            name: "Հարավային Կորեա",
            capital: "Սեուլ",
            flag: "https://flagcdn.com/w320/kr.png",
            symbol: "🥢",
            audio: "Հարավային Կորեա, մայրաքաղաք Սեուլ"
        },
        {
            name: "Թաիլանդ",
            capital: "Բանգկոկ",
            flag: "https://flagcdn.com/w320/th.png",
            symbol: "🐘",
            audio: "Թաիլանդ, մայրաքաղաք Բանգկոկ"
        },
        {
            name: "Սինգապուր",
            capital: "Սինգապուր",
            flag: "https://flagcdn.com/w320/sg.png",
            symbol: "🦁",
            audio: "Սինգապուր, մայրաքաղաք Սինգապուր"
        },
        {
            name: "Ինդոնեզիա",
            capital: "Ջակարտա",
            flag: "https://flagcdn.com/w320/id.png",
            symbol: "🌴",
            audio: "Ինդոնեզիա, մայրաքաղաք Ջակարտա"
        },
        {
            name: "Մալայզիա",
            capital: "Կուալա Լումպուր",
            flag: "https://flagcdn.com/w320/my.png",
            symbol: "🌴",
            audio: "Մալայզիա, մայրաքաղաք Կուալա Լումպուր"
        },
        {
            name: "Վիետնամ",
            capital: "Հանոյ",
            flag: "https://flagcdn.com/w320/vn.png",
            symbol: "🍜",
            audio: "Վիետնամ, մայրաքաղաք Հանոյ"
        },
        {
            name: "Ֆիլիպիններ",
            capital: "Մանիլա",
            flag: "https://flagcdn.com/w320/ph.png",
            symbol: "🌺",
            audio: "Ֆիլիպիններ, մայրաքաղաք Մանիլա"
        },
        {
            name: "Բանգլադեշ",
            capital: "Դակա",
            flag: "https://flagcdn.com/w320/bd.png",
            symbol: "🌾",
            audio: "Բանգլադեշ, մայրաքաղաք Դակա"
        },
        {
            name: "Պակիստան",
            capital: "Իսլամաբադ",
            flag: "https://flagcdn.com/w320/pk.png",
            symbol: "🌙",
            audio: "Պակիստան, մայրաքաղաք Իսլամաբադ"
        },
        {
            name: "Աֆղանստան",
            capital: "Կաբուլ",
            flag: "https://flagcdn.com/w320/af.png",
            symbol: "🏔️",
            audio: "Աֆղանստան, մայրաքաղաք Կաբուլ"
        },
        {
            name: "Իրան",
            capital: "Թեհրան",
            flag: "https://flagcdn.com/w320/ir.png",
            symbol: "🕌",
            audio: "Իրան, մայրաքաղաք Թեհրան"
        },
        {
            name: "Իրաք",
            capital: "Բաղդադ",
            flag: "https://flagcdn.com/w320/iq.png",
            symbol: "🕌",
            audio: "Իրաք, մայրաքաղաք Բաղդադ"
        },
        {
            name: "Սաուդյան Արաբիա",
            capital: "Ռիադ",
            flag: "https://flagcdn.com/w320/sa.png",
            symbol: "🕌",
            audio: "Սաուդյան Արաբիա, մայրաքաղաք Ռիադ"
        },
        {
            name: "Իսրայել",
            capital: "Երուսաղեմ",
            flag: "https://flagcdn.com/w320/il.png",
            symbol: "✡️",
            audio: "Իսրայել, մայրաքաղաք Երուսաղեմ"
        },
        {
            name: "Լիբանան",
            capital: "Բեյրութ",
            flag: "https://flagcdn.com/w320/lb.png",
            symbol: "🌲",
            audio: "Լիբանան, մայրաքաղաք Բեյրութ"
        },
        {
            name: "Հորդանան",
            capital: "Ամման",
            flag: "https://flagcdn.com/w320/jo.png",
            symbol: "🏺",
            audio: "Հորդանան, մայրաքաղաք Ամման"
        },
        {
            name: "Սիրիա",
            capital: "Դամասկոս",
            flag: "https://flagcdn.com/w320/sy.png",
            symbol: "🏺",
            audio: "Սիրիա, մայրաքաղաք Դամասկոս"
        },
        {
            name: "Ղազախստան",
            capital: "Աստանա",
            flag: "https://flagcdn.com/w320/kz.png",
            symbol: "🐎",
            audio: "Ղազախստան, մայրաքաղաք Աստանա"
        },
        {
            name: "Ուզբեկստան",
            capital: "Տաշքենդ",
            flag: "https://flagcdn.com/w320/uz.png",
            symbol: "🏺",
            audio: "Ուզբեկստան, մայրաքաղաք Տաշքենդ"
        },
        {
            name: "Ղրղզստան",
            capital: "Բիշքեկ",
            flag: "https://flagcdn.com/w320/kg.png",
            symbol: "🏔️",
            audio: "Ղրղզստան, մայրաքաղաք Բիշքեկ"
        },
        {
            name: "Տաջիկստան",
            capital: "Դուշանբե",
            flag: "https://flagcdn.com/w320/tj.png",
            symbol: "🏔️",
            audio: "Տաջիկստան, մայրաքաղաք Դուշանբե"
        },
        {
            name: "Տուրկմենստան",
            capital: "Աշխաբադ",
            flag: "https://flagcdn.com/w320/tm.png",
            symbol: "🐎",
            audio: "Տուրկմենստան, մայրաքաղաք Աշխաբադ"
        },
        {
            name: "Մոնղոլիա",
            capital: "Ուլան Բատոր",
            flag: "https://flagcdn.com/w320/mn.png",
            symbol: "🐎",
            audio: "Մոնղոլիա, մայրաքաղաք Ուլան Բատոր"
        },
        {
            name: "Մյանմա",
            capital: "Նեյպիդո",
            flag: "https://flagcdn.com/w320/mm.png",
            symbol: "🏺",
            audio: "Մյանմա, մայրաքաղաք Նեյպիդո"
        },
        {
            name: "Կամբոջա",
            capital: "Փնոմ Պեն",
            flag: "https://flagcdn.com/w320/kh.png",
            symbol: "🏛️",
            audio: "Կամբոջա, մայրաքաղաք Փնոմ Պեն"
        },
        {
            name: "Լաոս",
            capital: "Վիենտյան",
            flag: "https://flagcdn.com/w320/la.png",
            symbol: "🐘",
            audio: "Լաոս, մայրաքաղաք Վիենտյան"
        },
        {
            name: "Բրունեյ",
            capital: "Բանդար Սերի Բեգավան",
            flag: "https://flagcdn.com/w320/bn.png",
            symbol: "🛢️",
            audio: "Բրունեյ, մայրաքաղաք Բանդար Սերի Բեգավան"
        }
    ],
    africa: [
        {
            name: "Եգիպտոս",
            capital: "Կահիրե",
            flag: "https://flagcdn.com/w320/eg.png",
            symbol: "🏺",
            audio: "Եգիպտոս, մայրաքաղաք Կահիրե"
        },
        {
            name: "Հարավային Աֆրիկա",
            capital: "Քեյփթաուն",
            flag: "https://flagcdn.com/w320/za.png",
            symbol: "🦁",
            audio: "Հարավային Աֆրիկա, մայրաքաղաք Քեյփթաուն"
        },
        {
            name: "Նիգերիա",
            capital: "Աբուջա",
            flag: "https://flagcdn.com/w320/ng.png",
            symbol: "🦁",
            audio: "Նիգերիա, մայրաքաղաք Աբուջա"
        },
        {
            name: "Քենիա",
            capital: "Նայրոբի",
            flag: "https://flagcdn.com/w320/ke.png",
            symbol: "🦒",
            audio: "Քենիա, մայրաքաղաք Նայրոբի"
        },
        {
            name: "Մարոկկո",
            capital: "Ռաբաթ",
            flag: "https://flagcdn.com/w320/ma.png",
            symbol: "🐪",
            audio: "Մարոկկո, մայրաքաղաք Ռաբաթ"
        },
        {
            name: "Ալժիր",
            capital: "Ալժիր",
            flag: "https://flagcdn.com/w320/dz.png",
            symbol: "🐪",
            audio: "Ալժիր, մայրաքաղաք Ալժիր"
        },
        {
            name: "Լիբիա",
            capital: "Տրիպոլի",
            flag: "https://flagcdn.com/w320/ly.png",
            symbol: "🐪",
            audio: "Լիբիա, մայրաքաղաք Տրիպոլի"
        },
        {
            name: "Թունիս",
            capital: "Թունիս",
            flag: "https://flagcdn.com/w320/tn.png",
            symbol: "🌴",
            audio: "Թունիս, մայրաքաղաք Թունիս"
        },
        {
            name: "Եթովպիա",
            capital: "Ադիս Աբեբա",
            flag: "https://flagcdn.com/w320/et.png",
            symbol: "☕",
            audio: "Եթովպիա, մայրաքաղաք Ադիս Աբեբա"
        },
        {
            name: "Գանա",
            capital: "Ակրա",
            flag: "https://flagcdn.com/w320/gh.png",
            symbol: "🥇",
            audio: "Գանա, մայրաքաղաք Ակրա"
        },
        {
            name: "Սենեգալ",
            capital: "Դակար",
            flag: "https://flagcdn.com/w320/sn.png",
            symbol: "🌾",
            audio: "Սենեգալ, մայրաքաղաք Դակար"
        },
        {
            name: "Կոտ դ'Իվուար",
            capital: "Յամուսուկրո",
            flag: "https://flagcdn.com/w320/ci.png",
            symbol: "🍫",
            audio: "Կոտ դ'Իվուար, մայրաքաղաք Յամուսուկրո"
        },
        {
            name: "Կամերուն",
            capital: "Յաունդե",
            flag: "https://flagcdn.com/w320/cm.png",
            symbol: "⚽",
            audio: "Կամերուն, մայրաքաղաք Յաունդե"
        },
        {
            name: "Կոնգո",
            capital: "Կինշասա",
            flag: "https://flagcdn.com/w320/cd.png",
            symbol: "🦍",
            audio: "Կոնգո, մայրաքաղաք Կինշասա"
        },
        {
            name: "Ուգանդա",
            capital: "Կամպալա",
            flag: "https://flagcdn.com/w320/ug.png",
            symbol: "🦍",
            audio: "Ուգանդա, մայրաքաղաք Կամպալա"
        },
        {
            name: "Տանզանիա",
            capital: "Դոդոմա",
            flag: "https://flagcdn.com/w320/tz.png",
            symbol: "🦒",
            audio: "Տանզանիա, մայրաքաղաք Դոդոմա"
        },
        {
            name: "Զիմբաբվե",
            capital: "Հարարե",
            flag: "https://flagcdn.com/w320/zw.png",
            symbol: "🦁",
            audio: "Զիմբաբվե, մայրաքաղաք Հարարե"
        },
        {
            name: "Բոտսվանա",
            capital: "Գաբորոնե",
            flag: "https://flagcdn.com/w320/bw.png",
            symbol: "💎",
            audio: "Բոտսվանա, մայրաքաղաք Գաբորոնե"
        },
        {
            name: "Նամիբիա",
            capital: "Վինդհուկ",
            flag: "https://flagcdn.com/w320/na.png",
            symbol: "🏜️",
            audio: "Նամիբիա, մայրաքաղաք Վինդհուկ"
        },
        {
            name: "Անգոլա",
            capital: "Լուանդա",
            flag: "https://flagcdn.com/w320/ao.png",
            symbol: "🛢️",
            audio: "Անգոլա, մայրաքաղաք Լուանդա"
        },
        {
            name: "Մոզամբիկ",
            capital: "Մապուտո",
            flag: "https://flagcdn.com/w320/mz.png",
            symbol: "🌊",
            audio: "Մոզամբիկ, մայրաքաղաք Մապուտո"
        },
        {
            name: "Մադագասկար",
            capital: "Անտանանարիվո",
            flag: "https://flagcdn.com/w320/mg.png",
            symbol: "🦎",
            audio: "Մադագասկար, մայրաքաղաք Անտանանարիվո"
        },
        {
            name: "Մավրիկիոս",
            capital: "Պորտ Լուի",
            flag: "https://flagcdn.com/w320/mu.png",
            symbol: "🌺",
            audio: "Մավրիկիոս, մայրաքաղաք Պորտ Լուի"
        },
        {
            name: "Սեյշելներ",
            capital: "Վիկտորիա",
            flag: "https://flagcdn.com/w320/sc.png",
            symbol: "🌺",
            audio: "Սեյշելներ, մայրաքաղաք Վիկտորիա"
        }
    ],
    americas: [
        {
            name: "ԱՄՆ",
            capital: "Վաշինգտոն",
            flag: "https://flagcdn.com/w320/us.png",
            symbol: "🦅",
            audio: "Ամերիկայի Միացյալ Նահանգներ, մայրաքաղաք Վաշինգտոն"
        },
        {
            name: "Կանադա",
            capital: "Օտտավա",
            flag: "https://flagcdn.com/w320/ca.png",
            symbol: "🍁",
            audio: "Կանադա, մայրաքաղաք Օտտավա"
        },
        {
            name: "Բրազիլիա",
            capital: "Բրազիլիա",
            flag: "https://flagcdn.com/w320/br.png",
            symbol: "🌴",
            audio: "Բրազիլիա, մայրաքաղաք Բրազիլիա"
        },
        {
            name: "Արգենտինա",
            capital: "Բուենոս Այրես",
            flag: "https://flagcdn.com/w320/ar.png",
            symbol: "🥩",
            audio: "Արգենտինա, մայրաքաղաք Բուենոս Այրես"
        },
        {
            name: "Մեքսիկա",
            capital: "Մեխիկո",
            flag: "https://flagcdn.com/w320/mx.png",
            symbol: "🌶️",
            audio: "Մեքսիկա, մայրաքաղաք Մեխիկո"
        },
        {
            name: "Չիլի",
            capital: "Սանտյագո",
            flag: "https://flagcdn.com/w320/cl.png",
            symbol: "🏔️",
            audio: "Չիլի, մայրաքաղաք Սանտյագո"
        },
        {
            name: "Պերու",
            capital: "Լիմա",
            flag: "https://flagcdn.com/w320/pe.png",
            symbol: "🏛️",
            audio: "Պերու, մայրաքաղաք Լիմա"
        },
        {
            name: "Կոլումբիա",
            capital: "Բոգոտա",
            flag: "https://flagcdn.com/w320/co.png",
            symbol: "☕",
            audio: "Կոլումբիա, մայրաքաղաք Բոգոտա"
        },
        {
            name: "Վենեսուելա",
            capital: "Կարակաս",
            flag: "https://flagcdn.com/w320/ve.png",
            symbol: "🛢️",
            audio: "Վենեսուելա, մայրաքաղաք Կարակաս"
        },
        {
            name: "Էկվադոր",
            capital: "Քիտո",
            flag: "https://flagcdn.com/w320/ec.png",
            symbol: "🌋",
            audio: "Էկվադոր, մայրաքաղաք Քիտո"
        },
        {
            name: "Բոլիվիա",
            capital: "Սուկրե",
            flag: "https://flagcdn.com/w320/bo.png",
            symbol: "🏔️",
            audio: "Բոլիվիա, մայրաքաղաք Սուկրե"
        },
        {
            name: "Պարագվայ",
            capital: "Ասունսիոն",
            flag: "https://flagcdn.com/w320/py.png",
            symbol: "🌾",
            audio: "Պարագվայ, մայրաքաղաք Ասունսիոն"
        },
        {
            name: "Ուրուգվայ",
            capital: "Մոնտեվիդեո",
            flag: "https://flagcdn.com/w320/uy.png",
            symbol: "🥩",
            audio: "Ուրուգվայ, մայրաքաղաք Մոնտեվիդեո"
        },
        {
            name: "Գայանա",
            capital: "Ջորջթաուն",
            flag: "https://flagcdn.com/w320/gy.png",
            symbol: "🌴",
            audio: "Գայանա, մայրաքաղաք Ջորջթաուն"
        },
        {
            name: "Սուրինամ",
            capital: "Պարամարիբո",
            flag: "https://flagcdn.com/w320/sr.png",
            symbol: "🌴",
            audio: "Սուրինամ, մայրաքաղաք Պարամարիբո"
        },
        {
            name: "Կուբա",
            capital: "Հավանա",
            flag: "https://flagcdn.com/w320/cu.png",
            symbol: "🚬",
            audio: "Կուբա, մայրաքաղաք Հավանա"
        },
        {
            name: "Դոմինիկյան Հանրապետություն",
            capital: "Սանտո Դոմինգո",
            flag: "https://flagcdn.com/w320/do.png",
            symbol: "🌴",
            audio: "Դոմինիկյան Հանրապետություն, մայրաքաղաք Սանտո Դոմինգո"
        },
        {
            name: "Հայիթի",
            capital: "Պորտ-օ-Պրենս",
            flag: "https://flagcdn.com/w320/ht.png",
            symbol: "🌴",
            audio: "Հայիթի, մայրաքաղաք Պորտ-օ-Պրենս"
        },
        {
            name: "Ճամայկա",
            capital: "Կինգստոն",
            flag: "https://flagcdn.com/w320/jm.png",
            symbol: "🎵",
            audio: "Ճամայկա, մայրաքաղաք Կինգստոն"
        },
        {
            name: "Բարբադոս",
            capital: "Բրիջթաուն",
            flag: "https://flagcdn.com/w320/bb.png",
            symbol: "🌊",
            audio: "Բարբադոս, մայրաքաղաք Բրիջթաուն"
        },
        {
            name: "Տրինիդադ և Տոբագո",
            capital: "Պորտ օֆ Սփեյն",
            flag: "https://flagcdn.com/w320/tt.png",
            symbol: "🛢️",
            audio: "Տրինիդադ և Տոբագո, մայրաքաղաք Պորտ օֆ Սփեյն"
        },
        {
            name: "Գվատեմալա",
            capital: "Գվատեմալա",
            flag: "https://flagcdn.com/w320/gt.png",
            symbol: "🌶️",
            audio: "Գվատեմալա, մայրաքաղաք Գվատեմալա"
        },
        {
            name: "Հոնդուրաս",
            capital: "Տեգուսիգալպա",
            flag: "https://flagcdn.com/w320/hn.png",
            symbol: "🌴",
            audio: "Հոնդուրաս, մայրաքաղաք Տեգուսիգալպա"
        },
        {
            name: "Նիկարագուա",
            capital: "Մանագուա",
            flag: "https://flagcdn.com/w320/ni.png",
            symbol: "🌋",
            audio: "Նիկարագուա, մայրաքաղաք Մանագուա"
        },
        {
            name: "Կոստա Ռիկա",
            capital: "Սան Խոսե",
            flag: "https://flagcdn.com/w320/cr.png",
            symbol: "🌴",
            audio: "Կոստա Ռիկա, մայրաքաղաք Սան Խոսե"
        },
        {
            name: "Պանամա",
            capital: "Պանամա",
            flag: "https://flagcdn.com/w320/pa.png",
            symbol: "🚢",
            audio: "Պանամա, մայրաքաղաք Պանամա"
        },
        {
            name: "Բելիզ",
            capital: "Բելմոպան",
            flag: "https://flagcdn.com/w320/bz.png",
            symbol: "🌴",
            audio: "Բելիզ, մայրաքաղաք Բելմոպան"
        }
    ],
    oceania: [
        {
            name: "Ավստրալիա",
            capital: "Կանբերա",
            flag: "https://flagcdn.com/w320/au.png",
            symbol: "🦘",
            audio: "Ավստրալիա, մայրաքաղաք Կանբերա"
        },
        {
            name: "Նոր Զելանդիա",
            capital: "Վելինգտոն",
            flag: "https://flagcdn.com/w320/nz.png",
            symbol: "🥝",
            audio: "Նոր Զելանդիա, մայրաքաղաք Վելինգտոն"
        },
        {
            name: "Ֆիջի",
            capital: "Սուվա",
            flag: "https://flagcdn.com/w320/fj.png",
            symbol: "🌺",
            audio: "Ֆիջի, մայրաքաղաք Սուվա"
        },
        {
            name: "Պապուա Նոր Գվինեա",
            capital: "Պորտ Մորսբի",
            flag: "https://flagcdn.com/w320/pg.png",
            symbol: "🦜",
            audio: "Պապուա Նոր Գվինեա, մայրաքաղաք Պորտ Մորսբի"
        },
        {
            name: "Սողոմոնյան Կղզիներ",
            capital: "Հոնիարա",
            flag: "https://flagcdn.com/w320/sb.png",
            symbol: "🌊",
            audio: "Սողոմոնյան Կղզիներ, մայրաքաղաք Հոնիարա"
        },
        {
            name: "Վանուատու",
            capital: "Պորտ Վիլա",
            flag: "https://flagcdn.com/w320/vu.png",
            symbol: "🌋",
            audio: "Վանուատու, մայրաքաղաք Պորտ Վիլա"
        },
        {
            name: "Նոր Կալեդոնիա",
            capital: "Նումեա",
            flag: "https://flagcdn.com/w320/nc.png",
            symbol: "🌺",
            audio: "Նոր Կալեդոնիա, մայրաքաղաք Նումեա"
        },
        {
            name: "Ֆրանսիական Պոլինեզիա",
            capital: "Պապեետե",
            flag: "https://flagcdn.com/w320/pf.png",
            symbol: "🌺",
            audio: "Ֆրանսիական Պոլինեզիա, մայրաքաղաք Պապեետե"
        },
        {
            name: "Սամոա",
            capital: "Ապիա",
            flag: "https://flagcdn.com/w320/ws.png",
            symbol: "🌺",
            audio: "Սամոա, մայրաքաղաք Ապիա"
        },
        {
            name: "Տոնգա",
            capital: "Նուկուալոֆա",
            flag: "https://flagcdn.com/w320/to.png",
            symbol: "🌺",
            audio: "Տոնգա, մայրաքաղաք Նուկուալոֆա"
        },
        {
            name: "Միկրոնեզիա",
            capital: "Պալիկիր",
            flag: "https://flagcdn.com/w320/fm.png",
            symbol: "🌊",
            audio: "Միկրոնեզիա, մայրաքաղաք Պալիկիր"
        },
        {
            name: "Մարշալյան Կղզիներ",
            capital: "Մաջուրո",
            flag: "https://flagcdn.com/w320/mh.png",
            symbol: "🌊",
            audio: "Մարշալյան Կղզիներ, մայրաքաղաք Մաջուրո"
        },
        {
            name: "Պալաու",
            capital: "Նգերուլմուդ",
            flag: "https://flagcdn.com/w320/pw.png",
            symbol: "🌊",
            audio: "Պալաու, մայրաքաղաք Նգերուլմուդ"
        },
        {
            name: "Կիրիբատի",
            capital: "Տարավա",
            flag: "https://flagcdn.com/w320/ki.png",
            symbol: "🌊",
            audio: "Կիրիբատի, մայրաքաղաք Տարավա"
        },
        {
            name: "Նաուրու",
            capital: "Յարեն",
            flag: "https://flagcdn.com/w320/nr.png",
            symbol: "🦜",
            audio: "Նաուրու, մայրաքաղաք Յարեն"
        },
        {
            name: "Տուվալու",
            capital: "Ֆունաֆուտի",
            flag: "https://flagcdn.com/w320/tv.png",
            symbol: "🌊",
            audio: "Տուվալու, մայրաքաղաք Ֆունաֆուտի"
        }
    ]
};

// Game State
let currentContinent = '';
let currentTest = null;
let testScore = 0;
let currentQuestion = 0;
let soundEnabled = true;
let volume = 0.5;
let currentLanguage = 'armenian'; // 'armenian', 'russian', 'english'
let useOpenAI = false; // Toggle between OpenAI and Web Speech API

// Language translations
const translations = {
    armenian: {
        title: '🌍 Երկրների Դրոշներ 🌍',
        learn: 'Ուսուցում',
        test: 'Տեստ',
        settings: 'Կարգավորումներ',
        back: '← Վերադառնալ',
        capital: 'Մայրաքաղաք',
        listen: '🔊 Լսել',
        next: 'Հաջորդ հարց',
        newTest: 'Նոր տեստ',
        soundOn: 'Ձայնը միացված է',
        soundOff: 'Ձայնը անջատված է',
        languageChanged: 'Լեզուն փոխվել է հայերեն',
        correct: 'Ճիշտ է!',
        incorrect: 'Սխալ է',
        selectContinent: 'Ընտրեք մայրաքաղաքը',
        whichCountry: 'Ո՞ր երկրի դրոշն է սա:',
        volume: 'Ձայնի մակարդակ',
        difficulty: 'Բարդություն',
        easy: 'Հեշտ',
        medium: 'Միջին',
        hard: 'Բարդ',
        europe: 'Եվրոպա',
        asia: 'Ասիա',
        africa: 'Աֆրիկա',
        americas: 'Ամերիկա',
        oceania: 'Օվկիանիա',
        // Country names
        countries: {
            'Հայաստան': 'Հայաստան',
            'Ռուսաստան': 'Ռուսաստան',
            'Գերմանիա': 'Գերմանիա',
            'Ֆրանսիա': 'Ֆրանսիա',
            'Իտալիա': 'Իտալիա',
            'Իսպանիա': 'Իսպանիա',
            'Մեծ Բրիտանիա': 'Մեծ Բրիտանիա',
            'Նիդերլանդներ': 'Նիդերլանդներ',
            'Բելգիա': 'Բելգիա',
            'Շվեյցարիա': 'Շվեյցարիա',
            'Ավստրիա': 'Ավստրիա',
            'Շվեդիա': 'Շվեդիա',
            'Նորվեգիա': 'Նորվեգիա',
            'Դանիա': 'Դանիա',
            'Ֆինլանդիա': 'Ֆինլանդիա',
            'Լեհաստան': 'Լեհաստան',
            'Չեխիա': 'Չեխիա',
            'Հունգարիա': 'Հունգարիա',
            'Ռումինիա': 'Ռումինիա',
            'Բուլղարիա': 'Բուլղարիա',
            'Հունաստան': 'Հունաստան',
            'Թուրքիա': 'Թուրքիա',
            'Ուկրաինա': 'Ուկրաինա',
            'Բելառուս': 'Բելառուս',
            'Լիտվա': 'Լիտվա',
            'Լատվիա': 'Լատվիա',
            'Էստոնիա': 'Էստոնիա',
            'Իռլանդիա': 'Իռլանդիա',
            'Պորտուգալիա': 'Պորտուգալիա',
            'Լյուքսեմբուրգ': 'Լյուքսեմբուրգ',
            'Մալթա': 'Մալթա',
            'Կիպրոս': 'Կիպրոս',
            'Սլովակիա': 'Սլովակիա',
            'Սլովենիա': 'Սլովենիա',
            'Խորվաթիա': 'Խորվաթիա',
            'Սերբիա': 'Սերբիա',
            'Բոսնիա և Հերցեգովինա': 'Բոսնիա և Հերցեգովինա',
            'Չեռնոգորիա': 'Չեռնոգորիա',
            'Ալբանիա': 'Ալբանիա',
            'Հյուսիսային Մակեդոնիա': 'Հյուսիսային Մակեդոնիա'
        }
    },
    russian: {
        title: '🌍 Флаги Стран 🌍',
        learn: 'Обучение',
        test: 'Тест',
        settings: 'Настройки',
        back: '← Назад',
        capital: 'Столица',
        listen: '🔊 Слушать',
        next: 'Следующий вопрос',
        newTest: 'Новый тест',
        soundOn: 'Звук включен',
        soundOff: 'Звук выключен',
        languageChanged: 'Язык изменен на русский',
        correct: 'Правильно!',
        incorrect: 'Неправильно',
        selectContinent: 'Выберите континент',
        whichCountry: 'Флаг какой страны это?',
        volume: 'Громкость',
        difficulty: 'Сложность',
        easy: 'Легко',
        medium: 'Средне',
        hard: 'Сложно',
        europe: 'Европа',
        asia: 'Азия',
        africa: 'Африка',
        americas: 'Америка',
        oceania: 'Океания',
        // Country names
        countries: {
            'Հայաստան': 'Армения',
            'Ռուսաստան': 'Россия',
            'Գերմանիա': 'Германия',
            'Ֆրանսիա': 'Франция',
            'Իտալիա': 'Италия',
            'Իսպանիա': 'Испания',
            'Մեծ Բրիտանիա': 'Великобритания',
            'Նիդերլանդներ': 'Нидерланды',
            'Բելգիա': 'Бельгия',
            'Շվեյցարիա': 'Швейцария',
            'Ավստրիա': 'Австрия',
            'Շվեդիա': 'Швеция',
            'Նորվեգիա': 'Норвегия',
            'Դանիա': 'Дания',
            'Ֆինլանդիա': 'Финляндия',
            'Լեհաստան': 'Польша',
            'Չեխիա': 'Чехия',
            'Հունգարիա': 'Венгрия',
            'Ռումինիա': 'Румыния',
            'Բուլղարիա': 'Болгария',
            'Հունաստան': 'Греция',
            'Թուրքիա': 'Турция',
            'Ուկրաինա': 'Украина',
            'Բելառուս': 'Беларусь',
            'Լիտվա': 'Литва',
            'Լատվիա': 'Латвия',
            'Էստոնիա': 'Эстония',
            'Իռլանդիա': 'Ирландия',
            'Պորտուգալիա': 'Португалия',
            'Լյուքսեմբուրգ': 'Люксембург',
            'Մալթա': 'Мальта',
            'Կիպրոս': 'Кипр',
            'Սլովակիա': 'Словакия',
            'Սլովենիա': 'Словения',
            'Խորվաթիա': 'Хорватия',
            'Սերբիա': 'Сербия',
            'Բոսնիա և Հերցեգովինա': 'Босния и Герцеговина',
            'Չեռնոգորիա': 'Черногория',
            'Ալբանիա': 'Албания',
            'Հյուսիսային Մակեդոնիա': 'Северная Македония'
        }
    },
    english: {
        title: '🌍 Country Flags 🌍',
        learn: 'Learn',
        test: 'Test',
        settings: 'Settings',
        back: '← Back',
        capital: 'Capital',
        listen: '🔊 Listen',
        next: 'Next Question',
        newTest: 'New Test',
        soundOn: 'Sound is on',
        soundOff: 'Sound is off',
        languageChanged: 'Language changed to English',
        correct: 'Correct!',
        incorrect: 'Incorrect',
        selectContinent: 'Select Continent',
        whichCountry: 'Which country flag is this?',
        volume: 'Volume',
        difficulty: 'Difficulty',
        easy: 'Easy',
        medium: 'Medium',
        hard: 'Hard',
        europe: 'Europe',
        asia: 'Asia',
        africa: 'Africa',
        americas: 'Americas',
        oceania: 'Oceania',
        // Country names
        countries: {
            'Հայաստան': 'Armenia',
            'Ռուսաստան': 'Russia',
            'Գերմանիա': 'Germany',
            'Ֆրանսիա': 'France',
            'Իտալիա': 'Italy',
            'Իսպանիա': 'Spain',
            'Մեծ Բրիտանիա': 'United Kingdom',
            'Նիդերլանդներ': 'Netherlands',
            'Բելգիա': 'Belgium',
            'Շվեյցարիա': 'Switzerland',
            'Ավստրիա': 'Austria',
            'Շվեդիա': 'Sweden',
            'Նորվեգիա': 'Norway',
            'Դանիա': 'Denmark',
            'Ֆինլանդիա': 'Finland',
            'Լեհաստան': 'Poland',
            'Չեխիա': 'Czech Republic',
            'Հունգարիա': 'Hungary',
            'Ռումինիա': 'Romania',
            'Բուլղարիա': 'Bulgaria',
            'Հունաստան': 'Greece',
            'Թուրքիա': 'Turkey',
            'Ուկրաինա': 'Ukraine',
            'Բելառուս': 'Belarus',
            'Լիտվա': 'Lithuania',
            'Լատվիա': 'Latvia',
            'Էստոնիա': 'Estonia',
            'Իռլանդիա': 'Ireland',
            'Պորտուգալիա': 'Portugal',
            'Լյուքսեմբուրգ': 'Luxembourg',
            'Մալթա': 'Malta',
            'Կիպրոս': 'Cyprus',
            'Սլովակիա': 'Slovakia',
            'Սլովենիա': 'Slovenia',
            'Խորվաթիա': 'Croatia',
            'Սերբիա': 'Serbia',
            'Բոսնիա և Հերցեգովինա': 'Bosnia and Herzegovina',
            'Չեռնոգորիա': 'Montenegro',
            'Ալբանիա': 'Albania',
            'Հյուսիսային Մակեդոնիա': 'North Macedonia'
        }
    }
};

// DOM Elements
const audioPlayer = document.getElementById('audioPlayer');
const soundBtn = document.getElementById('soundBtn');
const languageBtn = document.getElementById('languageBtn');
const voiceTestBtn = document.getElementById('voiceTestBtn');
const ttsToggleBtn = document.getElementById('ttsToggleBtn');
const volumeSlider = document.getElementById('volumeSlider');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    // Set initial volume
    audioPlayer.volume = volume;
    
    // Show main menu
    showMainMenu();
}

function setupEventListeners() {
    // Sound toggle
    soundBtn.addEventListener('click', toggleSound);
    
    // Language toggle
    languageBtn.addEventListener('click', toggleLanguage);
    
    // Voice test
    voiceTestBtn.addEventListener('click', testVoices);
    
    // TTS toggle
    ttsToggleBtn.addEventListener('click', toggleTTS);
    
    // Volume control
    volumeSlider.addEventListener('input', function(e) {
        volume = e.target.value / 100;
        audioPlayer.volume = volume;
    });
}

// Navigation Functions
function showMainMenu() {
    hideAllScreens();
    document.getElementById('mainMenu').classList.remove('hidden');
}

function showContinents() {
    hideAllScreens();
    document.getElementById('continentsMenu').classList.remove('hidden');
}

function showCountries(continent) {
    currentContinent = continent;
    hideAllScreens();
    
    const countriesScreen = document.getElementById('countriesGrid');
    const continentTitle = document.getElementById('continentTitle');
    const countriesContainer = document.getElementById('countriesContainer');
    
    // Set continent title
    const continentNames = {
        'europe': 'Եվրոպա',
        'asia': 'Ասիա',
        'africa': 'Աֆրիկա',
        'americas': 'Ամերիկա',
        'oceania': 'Օվկիանիա'
    };
    
    continentTitle.textContent = continentNames[continent];
    
    // Clear and populate countries
    countriesContainer.innerHTML = '';
    
    countriesData[continent].forEach(country => {
        const countryCard = createCountryCard(country);
        countriesContainer.appendChild(countryCard);
    });
    
    countriesScreen.classList.remove('hidden');
}

function createCountryCard(country) {
    const card = document.createElement('div');
    card.className = 'country-card';
    card.onclick = () => showCountryModal(country);
    
    const t = translations[currentLanguage];
    const translatedName = t.countries[country.name] || country.name;
    
    card.innerHTML = `
        <img src="${country.flag}" alt="${translatedName}" class="country-flag">
        <div class="country-name">${translatedName}</div>
    `;
    
    return card;
}

function showCountryModal(country) {
    const modal = document.getElementById('countryModal');
    const countryName = document.getElementById('countryName');
    const countryFlag = document.getElementById('countryFlag');
    const countryCapital = document.getElementById('countryCapital');
    const countrySymbol = document.getElementById('countrySymbol');
    
    const t = translations[currentLanguage];
    const translatedName = t.countries[country.name] || country.name;
    
    countryName.textContent = translatedName;
    countryFlag.src = country.flag;
    countryFlag.alt = translatedName;
    countryCapital.textContent = country.capital;
    countrySymbol.textContent = country.symbol;
    
    modal.classList.remove('hidden');
    
    // Play audio automatically
    playCountryAudio(country);
}

function closeModal() {
    document.getElementById('countryModal').classList.add('hidden');
}

function playCountryAudio(country = null) {
    if (!soundEnabled) return;
    
    if (country) {
        // Use text-to-speech for the country
        speakText(country.audio);
    } else {
        // Get current country from modal
        const countryName = document.getElementById('countryName').textContent;
        const countryCapital = document.getElementById('countryCapital').textContent;
        
        // Create text based on current language
        let text;
        if (currentLanguage === 'armenian') {
            text = `${countryName}, մայրաքաղաք ${countryCapital}`;
        } else if (currentLanguage === 'russian') {
            const russianName = convertToRussian(countryName);
            const russianCapital = convertToRussian(countryCapital);
            text = `${russianName}, столица ${russianCapital}`;
        } else if (currentLanguage === 'english') {
            const englishName = convertToEnglish(countryName);
            const englishCapital = convertToEnglish(countryCapital);
            text = `${englishName}, capital ${englishCapital}`;
        }
        
        speakText(text);
    }
    
    // Add visual feedback for audio
    showAudioFeedback();
}

function showAudioFeedback() {
    // Create a visual indicator that audio is playing
    const audioIndicator = document.createElement('div');
    audioIndicator.className = 'audio-indicator';
    audioIndicator.innerHTML = '🔊';
    audioIndicator.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 3rem;
        z-index: 9999;
        animation: audioPulse 0.5s ease-in-out;
        pointer-events: none;
    `;
    
    document.body.appendChild(audioIndicator);
    
    // Remove after animation
    setTimeout(() => {
        if (audioIndicator.parentNode) {
            audioIndicator.parentNode.removeChild(audioIndicator);
        }
    }, 1000);
}

function speakText(text) {
    if (!soundEnabled) return;
    
    // Stop any current speech
    speechSynthesis.cancel();
    
    // Convert text based on current language
    let textToSpeak = text;
    let targetLang = 'en-US';
    
    if (currentLanguage === 'armenian') {
        // For Armenian text, try different approaches for better sound
        // First try with English names for better pronunciation
        textToSpeak = createAdvancedArmenianText(text);
        targetLang = 'en-US'; // Use English voice with phonetic text
    } else if (currentLanguage === 'russian') {
        // Convert to Russian
        textToSpeak = convertToRussian(text);
        targetLang = 'ru-RU';
    } else if (currentLanguage === 'english') {
        // Convert to English
        textToSpeak = convertToEnglish(text);
        targetLang = 'en-US';
    }
    
    // Try OpenAI TTS first if enabled
    if (useOpenAI) {
        speakWithOpenAI(textToSpeak, targetLang);
        return;
    }
    
    // Use Web Speech API
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.lang = targetLang;
        utterance.volume = volume;
        utterance.rate = 0.8; // Natural speaking rate
        utterance.pitch = 0.9; // Slightly lower pitch for more natural sound
        
        // Add event listeners for better control
        utterance.onstart = () => {
            console.log('Speech started:', textToSpeak);
        };
        
        utterance.onerror = (event) => {
            console.error('Speech error:', event.error);
        };
        
        // Wait for voices to load
        const speak = () => {
            const voices = speechSynthesis.getVoices();
            
            // Try to find the most natural voice for the target language
            let targetVoice = null;
            
            // Priority list of preferred voices (more natural sounding)
            const preferredVoices = [
                'Google UK English Female',
                'Google UK English Male', 
                'Google US English Female',
                'Google US English Male',
                'Microsoft Zira Desktop',
                'Microsoft David Desktop',
                'Samantha',
                'Karen',
                'Anna',
                'Alex',
                'Victoria',
                'Daniel',
                'Moira',
                'Tessa',
                'Veena',
                'Rishi',
                'Amélie',
                'Thomas',
                'Carmit',
                'Lekha',
                'Mariska',
                'Monica',
                'Nora',
                'Paulina',
                'Satu',
                'Sin-ji',
                'Ting-Ting',
                'Yuri'
            ];
            
            // First try to find a preferred voice
            for (const preferredName of preferredVoices) {
                targetVoice = voices.find(voice => 
                    voice.name === preferredName && 
                    voice.lang.startsWith(targetLang.split('-')[0])
                );
                if (targetVoice) break;
            }
            
            // If no preferred voice found, try to find any female voice
            if (!targetVoice) {
                targetVoice = voices.find(voice => 
                    voice.lang.startsWith(targetLang.split('-')[0]) &&
                    (voice.name.toLowerCase().includes('female') || 
                     voice.name.toLowerCase().includes('woman') ||
                     voice.name.toLowerCase().includes('girl'))
                );
            }
            
            // If still no voice, try any voice for the language
            if (!targetVoice) {
                targetVoice = voices.find(voice => voice.lang.startsWith(targetLang.split('-')[0]));
            }
            
            // If still no voice, try any available voice
            if (!targetVoice && voices.length > 0) {
                targetVoice = voices[0];
            }
            
            if (targetVoice) {
                utterance.voice = targetVoice;
                console.log('Using voice:', targetVoice.name, 'for language:', targetLang);
            }
            
            speechSynthesis.speak(utterance);
        };
        
        // If voices are already loaded, speak immediately
        if (speechSynthesis.getVoices().length > 0) {
            speak();
        } else {
            // Wait for voices to load
            speechSynthesis.onvoiceschanged = speak;
        }
    }
}

function createSimplifiedText(armenianText) {
    // Create a simplified English version for better pronunciation
    const countryMappings = {
        // System messages
        'Ձայնը միացված է': 'Sound is on',
        'Ձայնը անջատված է': 'Sound is off',
        'Լեզուն փոխվել է հայերեն': 'Language changed to Armenian',
        'Ճիշտ է!': 'Correct!',
        'Սխալ է': 'Incorrect',
        'մայրաքաղաք': 'capital',
        
        // Armenian to English phonetic mapping
        'Հայ': 'Hai',
        'Ռուս': 'Rus',
        'Գերման': 'German',
        'Ֆրանս': 'French',
        'Իտալ': 'Italian',
        'Իսպան': 'Spanish',
        'Բրիտան': 'British',
        'Նիդերլանդ': 'Dutch',
        'Բելգ': 'Belgian',
        'Շվեյցար': 'Swiss',
        'Ավստրի': 'Austrian',
        'Շվեդ': 'Swedish',
        'Նորվեգ': 'Norwegian',
        'Դանի': 'Danish',
        'Ֆինլանդ': 'Finnish',
        'Լեհ': 'Polish',
        'Չեխ': 'Czech',
        'Հունգար': 'Hungarian',
        'Ռումին': 'Romanian',
        'Բուլղար': 'Bulgarian',
        'Հուն': 'Greek',
        'Թուրք': 'Turkish',
        'Ուկրաին': 'Ukrainian',
        'Բելառուս': 'Belarusian',
        'Լիտվ': 'Lithuanian',
        'Լատվ': 'Latvian',
        'Էստոն': 'Estonian',
        'Իռլանդ': 'Irish',
        'Պորտուգալ': 'Portuguese',
        'Լյուքսեմբուրգ': 'Luxembourg',
        'Մալթ': 'Maltese',
        'Կիպրոս': 'Cypriot',
        'Սլովակ': 'Slovak',
        'Սլովեն': 'Slovenian',
        'Խորվաթ': 'Croatian',
        'Սերբ': 'Serbian',
        'Բոսնի': 'Bosnian',
        'Չեռնոգոր': 'Montenegrin',
        'Ալբան': 'Albanian',
        'Մակեդոն': 'Macedonian',
        
        // Countries
        'Հայաստան': 'Armenia',
        'Ռուսաստան': 'Russia', 
        'Գերմանիա': 'Germany',
        'Ֆրանսիա': 'France',
        'Իտալիա': 'Italy',
        'Իսպանիա': 'Spain',
        'Մեծ Բրիտանիա': 'United Kingdom',
        'Նիդերլանդներ': 'Netherlands',
        'Բելգիա': 'Belgium',
        'Շվեյցարիա': 'Switzerland',
        'Ավստրիա': 'Austria',
        'Շվեդիա': 'Sweden',
        'Նորվեգիա': 'Norway',
        'Դանիա': 'Denmark',
        'Ֆինլանդիա': 'Finland',
        'Լեհաստան': 'Poland',
        'Չեխիա': 'Czech Republic',
        'Հունգարիա': 'Hungary',
        'Ռումինիա': 'Romania',
        'Բուլղարիա': 'Bulgaria',
        'Հունաստան': 'Greece',
        'Թուրքիա': 'Turkey',
        'Ուկրաինա': 'Ukraine',
        'Բելառուս': 'Belarus',
        'Լիտվա': 'Lithuania',
        'Լատվիա': 'Latvia',
        'Էստոնիա': 'Estonia',
        'Իռլանդիա': 'Ireland',
        'Պորտուգալիա': 'Portugal',
        'Լյուքսեմբուրգ': 'Luxembourg',
        'Մալթա': 'Malta',
        'Կիպրոս': 'Cyprus',
        'Սլովակիա': 'Slovakia',
        'Սլովենիա': 'Slovenia',
        'Խորվաթիա': 'Croatia',
        'Սերբիա': 'Serbia',
        'Բոսնիա և Հերցեգովինա': 'Bosnia and Herzegovina',
        'Չեռնոգորիա': 'Montenegro',
        'Ալբանիա': 'Albania',
        'Հյուսիսային Մակեդոնիա': 'North Macedonia',
        'մայրաքաղաք': 'capital',
        'Երևան': 'Yerevan',
        'Մոսկվա': 'Moscow',
        'Բեռլին': 'Berlin',
        'Փարիզ': 'Paris',
        'Հռոմ': 'Rome',
        'Մադրիդ': 'Madrid',
        'Լոնդոն': 'London',
        'Ամստերդամ': 'Amsterdam',
        'Բրյուսել': 'Brussels',
        'Բեռն': 'Bern',
        'Վիեննա': 'Vienna',
        'Ստոկհոլմ': 'Stockholm',
        'Օսլո': 'Oslo',
        'Կոպենհագեն': 'Copenhagen',
        'Հելսինկի': 'Helsinki',
        'Վարշավա': 'Warsaw',
        'Պրահա': 'Prague',
        'Բուդապեշտ': 'Budapest',
        'Բուխարեստ': 'Bucharest',
        'Սոֆիա': 'Sofia',
        'Աթենք': 'Athens',
        'Անկարա': 'Ankara',
        'Կիև': 'Kyiv',
        'Մինսկ': 'Minsk',
        'Վիլնյուս': 'Vilnius',
        'Ռիգա': 'Riga',
        'Տալլին': 'Tallinn',
        'Դուբլին': 'Dublin',
        'Լիսաբոն': 'Lisbon',
        'Վալետա': 'Valletta',
        'Նիկոսիա': 'Nicosia',
        'Բրատիսլավա': 'Bratislava',
        'Լյուբլյանա': 'Ljubljana',
        'Զագրեբ': 'Zagreb',
        'Բելգրադ': 'Belgrade',
        'Սարաևո': 'Sarajevo',
        'Պոդգորիցա': 'Podgorica',
        'Տիրանա': 'Tirana',
        'Սկոպիե': 'Skopje'
    };
    
    let simplifiedText = armenianText;
    
    // Replace Armenian words with English equivalents
    for (const [armenian, english] of Object.entries(countryMappings)) {
        simplifiedText = simplifiedText.replace(new RegExp(armenian, 'g'), english);
    }
    
    return simplifiedText;
}

function createAdvancedArmenianText(armenianText) {
    // Simplified phonetic conversion for more natural pronunciation
    const phoneticMappings = {
        // Armenian letters to English phonetic equivalents (simplified)
        'ա': 'a', 'բ': 'b', 'գ': 'g', 'դ': 'd', 'ե': 'e', 'զ': 'z', 'է': 'e', 'ը': 'e', 'թ': 't', 'ժ': 'zh',
        'ի': 'i', 'լ': 'l', 'խ': 'h', 'ծ': 'ts', 'կ': 'k', 'հ': 'h', 'ձ': 'dz', 'ղ': 'gh', 'ճ': 'ch', 'մ': 'm',
        'յ': 'y', 'ն': 'n', 'շ': 'sh', 'ո': 'o', 'չ': 'ch', 'պ': 'p', 'ջ': 'j', 'ռ': 'r', 'ս': 's', 'վ': 'v',
        'տ': 't', 'ր': 'r', 'ց': 'ts', 'ու': 'u', 'փ': 'p', 'ք': 'k', 'և': 'ev', 'օ': 'o', 'ֆ': 'f',
        
        // Capital letters
        'Ա': 'A', 'Բ': 'B', 'Գ': 'G', 'Դ': 'D', 'Ե': 'E', 'Զ': 'Z', 'Է': 'E', 'Ը': 'E', 'Թ': 'T', 'Ժ': 'Zh',
        'Ի': 'I', 'Լ': 'L', 'Խ': 'H', 'Ծ': 'Ts', 'Կ': 'K', 'Հ': 'H', 'Ձ': 'Dz', 'Ղ': 'Gh', 'Ճ': 'Ch', 'Մ': 'M',
        'Յ': 'Y', 'Ն': 'N', 'Շ': 'Sh', 'Ո': 'O', 'Չ': 'Ch', 'Պ': 'P', 'Ջ': 'J', 'Ռ': 'R', 'Ս': 'S', 'Վ': 'V',
        'Տ': 'T', 'Ր': 'R', 'Ց': 'Ts', 'ՈՒ': 'U', 'Փ': 'P', 'Ք': 'K', 'Օ': 'O', 'Ֆ': 'F',
        
        // Common words and phrases (simplified for better pronunciation)
        'մայրաքաղաք': 'capital',
        'Հայաստան': 'Armenia',
        'Ռուսաստան': 'Russia',
        'Գերմանիա': 'Germany',
        'Ֆրանսիա': 'France',
        'Իտալիա': 'Italy',
        'Իսպանիա': 'Spain',
        'Մեծ Բրիտանիա': 'United Kingdom',
        'Նիդերլանդներ': 'Netherlands',
        'Բելգիա': 'Belgium',
        'Շվեյցարիա': 'Switzerland',
        'Ավստրիա': 'Austria',
        'Շվեդիա': 'Sweden',
        'Նորվեգիա': 'Norway',
        'Դանիա': 'Denmark',
        'Ֆինլանդիա': 'Finland',
        'Լեհաստան': 'Poland',
        'Չեխիա': 'Czech Republic',
        'Հունգարիա': 'Hungary',
        'Ռումինիա': 'Romania',
        'Բուլղարիա': 'Bulgaria',
        'Հունաստան': 'Greece',
        'Թուրքիա': 'Turkey',
        'Ուկրաինա': 'Ukraine',
        'Բելառուս': 'Belarus',
        'Լիտվա': 'Lithuania',
        'Լատվիա': 'Latvia',
        'Էստոնիա': 'Estonia',
        'Իռլանդիա': 'Ireland',
        'Պորտուգալիա': 'Portugal',
        'Լյուքսեմբուրգ': 'Luxembourg',
        'Մալթա': 'Malta',
        'Կիպրոս': 'Cyprus',
        'Սլովակիա': 'Slovakia',
        'Սլովենիա': 'Slovenia',
        'Խորվաթիա': 'Croatia',
        'Սերբիա': 'Serbia',
        'Բոսնիա և Հերցեգովինա': 'Bosnia and Herzegovina',
        'Չեռնոգորիա': 'Montenegro',
        'Ալբանիա': 'Albania',
        'Հյուսիսային Մակեդոնիա': 'North Macedonia',
        
        // Capitals
        'Երևան': 'Yerevan',
        'Մոսկվա': 'Moskva',
        'Բեռլին': 'Berlin',
        'Փարիզ': 'Paris',
        'Հռոմ': 'Hrom',
        'Մադրիդ': 'Madrid',
        'Լոնդոն': 'London',
        'Ամստերդամ': 'Amsterdam',
        'Բրյուսել': 'Bryusel',
        'Բեռն': 'Bern',
        'Վիեննա': 'Vienna',
        'Ստոկհոլմ': 'Stockholm',
        'Օսլո': 'Oslo',
        'Կոպենհագեն': 'Kopenhagen',
        'Հելսինկի': 'Helsinki',
        'Վարշավա': 'Varshava',
        'Պրահա': 'Prakha',
        'Բուդապեշտ': 'Budapesht',
        'Բուխարեստ': 'Bukharest',
        'Սոֆիա': 'Sofia',
        'Աթենք': 'Atenk',
        'Անկարա': 'Ankara',
        'Կիև': 'Kiev',
        'Մինսկ': 'Minsk',
        'Վիլնյուս': 'Vilnyus',
        'Ռիգա': 'Riga',
        'Տալլին': 'Tallinn',
        'Դուբլին': 'Dublin',
        'Լիսաբոն': 'Lisabon',
        'Վալետա': 'Valetta',
        'Նիկոսիա': 'Nikosiya',
        'Բրատիսլավա': 'Bratislava',
        'Լյուբլյանա': 'Lyublyana',
        'Զագրեբ': 'Zagreb',
        'Բելգրադ': 'Belgrad',
        'Սարաևո': 'Sarajevo',
        'Պոդգորիցա': 'Podgoritsa',
        'Տիրանա': 'Tirana',
        'Սկոպիե': 'Skopje'
    };
    
    let phoneticText = armenianText;
    
    // Replace common phrases first
    for (const [armenian, phonetic] of Object.entries(phoneticMappings)) {
        phoneticText = phoneticText.replace(new RegExp(armenian, 'g'), phonetic);
    }
    
    return phoneticText;
}

function convertToRussian(text) {
    // Convert Armenian text to Russian
    const russianMappings = {
        'Հայաստան': 'Армения',
        'Ռուսաստան': 'Россия',
        'Գերմանիա': 'Германия',
        'Ֆրանսիա': 'Франция',
        'Իտալիա': 'Италия',
        'Իսպանիա': 'Испания',
        'Մեծ Բրիտանիա': 'Великобритания',
        'Նիդերլանդներ': 'Нидерланды',
        'Բելգիա': 'Бельгия',
        'Շվեյցարիա': 'Швейцария',
        'Ավստրիա': 'Австрия',
        'Շվեդիա': 'Швеция',
        'Նորվեգիա': 'Норвегия',
        'Դանիա': 'Дания',
        'Ֆինլանդիա': 'Финляндия',
        'Լեհաստան': 'Польша',
        'Չեխիա': 'Чехия',
        'Հունգարիա': 'Венгрия',
        'Ռումինիա': 'Румыния',
        'Բուլղարիա': 'Болгария',
        'Հունաստան': 'Греция',
        'Թուրքիա': 'Турция',
        'Ուկրաինա': 'Украина',
        'Բելառուս': 'Беларусь',
        'Լիտվա': 'Литва',
        'Լատվիա': 'Латвия',
        'Էստոնիա': 'Эстония',
        'Իռլանդիա': 'Ирландия',
        'Պորտուգալիա': 'Португалия',
        'Լյուքսեմբուրգ': 'Люксембург',
        'Մալթա': 'Мальта',
        'Կիպրոս': 'Кипр',
        'Սլովակիա': 'Словакия',
        'Սլովենիա': 'Словения',
        'Խորվաթիա': 'Хорватия',
        'Սերբիա': 'Сербия',
        'Բոսնիա և Հերցեգովինա': 'Босния и Герцеговина',
        'Չեռնոգորիա': 'Черногория',
        'Ալբանիա': 'Албания',
        'Հյուսիսային Մակեդոնիա': 'Северная Македония',
        'մայրաքաղաք': 'столица',
        'Երևան': 'Ереван',
        'Մոսկվա': 'Москва',
        'Բեռլին': 'Берлин',
        'Փարիզ': 'Париж',
        'Հռոմ': 'Рим',
        'Մադրիդ': 'Мадрид',
        'Լոնդոն': 'Лондон',
        'Ամստերդամ': 'Амстердам',
        'Բրյուսել': 'Брюссель',
        'Բեռն': 'Берн',
        'Վիեննա': 'Вена',
        'Ստոկհոլմ': 'Стокгольм',
        'Օսլո': 'Осло',
        'Կոպենհագեն': 'Копенгаген',
        'Հելսինկի': 'Хельсинки',
        'Վարշավա': 'Варшава',
        'Պրահա': 'Прага',
        'Բուդապեշտ': 'Будапешт',
        'Բուխարեստ': 'Бухарест',
        'Սոֆիա': 'София',
        'Աթենք': 'Афины',
        'Անկարա': 'Анкара',
        'Կիև': 'Киев',
        'Մինսկ': 'Минск',
        'Վիլնյուս': 'Вильнюс',
        'Ռիգա': 'Рига',
        'Տալլին': 'Таллин',
        'Դուբլին': 'Дублин',
        'Լիսաբոն': 'Лиссабон',
        'Վալետա': 'Валлетта',
        'Նիկոսիա': 'Никосия',
        'Բրատիսլավա': 'Братислава',
        'Լյուբլյանա': 'Любляна',
        'Զագրեբ': 'Загреб',
        'Բելգրադ': 'Белград',
        'Սարաևո': 'Сараево',
        'Պոդգորիցա': 'Подгорица',
        'Տիրանա': 'Тирана',
        'Սկոպիե': 'Скопье'
    };
    
    let russianText = text;
    
    // Replace Armenian words with Russian equivalents
    for (const [armenian, russian] of Object.entries(russianMappings)) {
        russianText = russianText.replace(new RegExp(armenian, 'g'), russian);
    }
    
    return russianText;
}

function convertToEnglish(text) {
    // Convert Armenian text to English
    const englishMappings = {
        'Հայաստան': 'Armenia',
        'Ռուսաստան': 'Russia',
        'Գերմանիա': 'Germany',
        'Ֆրանսիա': 'France',
        'Իտալիա': 'Italy',
        'Իսպանիա': 'Spain',
        'Մեծ Բրիտանիա': 'United Kingdom',
        'Նիդերլանդներ': 'Netherlands',
        'Բելգիա': 'Belgium',
        'Շվեյցարիա': 'Switzerland',
        'Ավստրիա': 'Austria',
        'Շվեդիա': 'Sweden',
        'Նորվեգիա': 'Norway',
        'Դանիա': 'Denmark',
        'Ֆինլանդիա': 'Finland',
        'Լեհաստան': 'Poland',
        'Չեխիա': 'Czech Republic',
        'Հունգարիա': 'Hungary',
        'Ռումինիա': 'Romania',
        'Բուլղարիա': 'Bulgaria',
        'Հունաստան': 'Greece',
        'Թուրքիա': 'Turkey',
        'Ուկրաինա': 'Ukraine',
        'Բելառուս': 'Belarus',
        'Լիտվա': 'Lithuania',
        'Լատվիա': 'Latvia',
        'Էստոնիա': 'Estonia',
        'Իռլանդիա': 'Ireland',
        'Պորտուգալիա': 'Portugal',
        'Լյուքսեմբուրգ': 'Luxembourg',
        'Մալթա': 'Malta',
        'Կիպրոս': 'Cyprus',
        'Սլովակիա': 'Slovakia',
        'Սլովենիա': 'Slovenia',
        'Խորվաթիա': 'Croatia',
        'Սերբիա': 'Serbia',
        'Բոսնիա և Հերցեգովինա': 'Bosnia and Herzegovina',
        'Չեռնոգորիա': 'Montenegro',
        'Ալբանիա': 'Albania',
        'Հյուսիսային Մակեդոնիա': 'North Macedonia',
        'մայրաքաղաք': 'capital',
        'Երևան': 'Yerevan',
        'Մոսկվա': 'Moscow',
        'Բեռլին': 'Berlin',
        'Փարիզ': 'Paris',
        'Հռոմ': 'Rome',
        'Մադրիդ': 'Madrid',
        'Լոնդոն': 'London',
        'Ամստերդամ': 'Amsterdam',
        'Բրյուսել': 'Brussels',
        'Բեռն': 'Bern',
        'Վիեննա': 'Vienna',
        'Ստոկհոլմ': 'Stockholm',
        'Օսլո': 'Oslo',
        'Կոպենհագեն': 'Copenhagen',
        'Հելսինկի': 'Helsinki',
        'Վարշավա': 'Warsaw',
        'Պրահա': 'Prague',
        'Բուդապեշտ': 'Budapest',
        'Բուխարեստ': 'Bucharest',
        'Սոֆիա': 'Sofia',
        'Աթենք': 'Athens',
        'Անկարա': 'Ankara',
        'Կիև': 'Kyiv',
        'Մինսկ': 'Minsk',
        'Վիլնյուս': 'Vilnius',
        'Ռիգա': 'Riga',
        'Տալլին': 'Tallinn',
        'Դուբլին': 'Dublin',
        'Լիսաբոն': 'Lisbon',
        'Վալետա': 'Valletta',
        'Նիկոսիա': 'Nicosia',
        'Բրատիսլավա': 'Bratislava',
        'Լյուբլյանա': 'Ljubljana',
        'Զագրեբ': 'Zagreb',
        'Բելգրադ': 'Belgrade',
        'Սարաևո': 'Sarajevo',
        'Պոդգորիցա': 'Podgorica',
        'Տիրանա': 'Tirana',
        'Սկոպիե': 'Skopje'
    };
    
    let englishText = text;
    
    // Replace Armenian words with English equivalents
    for (const [armenian, english] of Object.entries(englishMappings)) {
        englishText = englishText.replace(new RegExp(armenian, 'g'), english);
    }
    
    return englishText;
}

// Test Functions
function startTest() {
    hideAllScreens();
    
    // Create test with random countries from all continents
    const allCountries = Object.values(countriesData).flat();
    const testCountries = getRandomCountries(allCountries, 10);
    
    currentTest = {
        countries: testCountries,
        currentQuestion: 0,
        score: 0,
        answers: []
    };
    
    showTestQuestion();
    document.getElementById('testScreen').classList.remove('hidden');
}

function getRandomCountries(countries, count) {
    const shuffled = [...countries].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function showTestQuestion() {
    const test = currentTest;
    const question = test.countries[test.currentQuestion];
    const allCountries = Object.values(countriesData).flat();
    const t = translations[currentLanguage];
    
    // Update progress
    const progress = ((test.currentQuestion + 1) / test.countries.length) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `${test.currentQuestion + 1}/${test.countries.length}`;
    
    // Set question
    document.getElementById('testQuestion').textContent = t.whichCountry;
    document.getElementById('testFlag').src = question.flag;
    document.getElementById('testFlag').alt = t.countries[question.name] || question.name;
    
    // Generate options (correct answer + 3 random wrong answers)
    const wrongAnswers = allCountries
        .filter(c => c.name !== question.name)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
    
    const options = [question, ...wrongAnswers].sort(() => 0.5 - Math.random());
    
    const optionsContainer = document.getElementById('testOptions');
    optionsContainer.innerHTML = '';
    
    options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'test-option';
        const translatedName = t.countries[option.name] || option.name;
        optionBtn.innerHTML = `${option.symbol} ${translatedName}`;
        optionBtn.onclick = () => selectAnswer(option, optionBtn);
        optionsContainer.appendChild(optionBtn);
    });
    
    // Hide feedback
    document.getElementById('testFeedback').classList.add('hidden');
}

function selectAnswer(selectedCountry, buttonElement) {
    const test = currentTest;
    const correctCountry = test.countries[test.currentQuestion];
    const isCorrect = selectedCountry.name === correctCountry.name;
    
    // Disable all options
    const options = document.querySelectorAll('.test-option');
    options.forEach(option => {
        option.disabled = true;
        option.onclick = null;
    });
    
    // Highlight correct/incorrect answers
    const t = translations[currentLanguage];
    options.forEach(option => {
        const countryName = option.textContent.replace(/^[^\s]+\s/, ''); // Remove emoji and space
        const translatedCorrectName = t.countries[correctCountry.name] || correctCountry.name;
        const translatedSelectedName = t.countries[selectedCountry.name] || selectedCountry.name;
        
        if (countryName === translatedCorrectName) {
            option.classList.add('correct');
        } else if (countryName === translatedSelectedName && !isCorrect) {
            option.classList.add('incorrect');
        }
    });
    
    // Update score
    if (isCorrect) {
        test.score++;
    }
    
    // Show feedback
    const feedback = document.getElementById('testFeedback');
    const feedbackText = document.getElementById('feedbackText');
    
    const translatedCorrectName = t.countries[correctCountry.name] || correctCountry.name;
    
    if (isCorrect) {
        feedback.classList.add('correct');
        feedback.classList.remove('incorrect');
        feedbackText.textContent = `${t.correct} 🎉 ${translatedCorrectName} - ${correctCountry.capital}`;
    } else {
        feedback.classList.add('incorrect');
        feedback.classList.remove('correct');
        feedbackText.textContent = `${t.incorrect} 😔 ${translatedCorrectName} - ${correctCountry.capital}`;
    }
    
    feedback.classList.remove('hidden');
    
    // Play audio feedback
    if (soundEnabled) {
        const audioText = isCorrect ? 'Ճիշտ է!' : 'Սխալ է';
        speakText(audioText);
    }
}

function nextQuestion() {
    const test = currentTest;
    test.currentQuestion++;
    
    if (test.currentQuestion < test.countries.length) {
        showTestQuestion();
    } else {
        showTestResults();
    }
}

function showTestResults() {
    const test = currentTest;
    const percentage = Math.round((test.score / test.countries.length) * 100);
    
    let message = '';
    if (percentage >= 90) {
        message = `Գերազանց! 🏆 Դուք ստացել եք ${test.score}/${test.countries.length} (${percentage}%)`;
    } else if (percentage >= 70) {
        message = `Լավ! 👍 Դուք ստացել եք ${test.score}/${test.countries.length} (${percentage}%)`;
    } else if (percentage >= 50) {
        message = `Բավարար! 😊 Դուք ստացել եք ${test.score}/${test.countries.length} (${percentage}%)`;
    } else {
        message = `Փորձեք նորից! 💪 Դուք ստացել եք ${test.score}/${test.countries.length} (${percentage}%)`;
    }
    
    const feedback = document.getElementById('testFeedback');
    const feedbackText = document.getElementById('feedbackText');
    const nextBtn = document.querySelector('.next-btn');
    
    feedback.classList.add('correct');
    feedback.classList.remove('incorrect');
    feedbackText.textContent = message;
    nextBtn.textContent = 'Նոր տեստ';
    nextBtn.onclick = startTest;
    
    feedback.classList.remove('hidden');
    
    // Play audio feedback
    if (soundEnabled) {
        speakText(message);
    }
}

function showSettings() {
    hideAllScreens();
    document.getElementById('settingsScreen').classList.remove('hidden');
}

// Utility Functions
function hideAllScreens() {
    const screens = [
        'mainMenu',
        'continentsMenu',
        'countriesGrid',
        'testScreen',
        'settingsScreen'
    ];
    
    screens.forEach(screenId => {
        document.getElementById(screenId).classList.add('hidden');
    });
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
    
    if (soundEnabled) {
        speakText(translations[currentLanguage].soundOn);
    } else {
        speakText(translations[currentLanguage].soundOff);
    }
}

function toggleLanguage() {
    const languages = ['armenian', 'russian', 'english'];
    const currentIndex = languages.indexOf(currentLanguage);
    const nextIndex = (currentIndex + 1) % languages.length;
    currentLanguage = languages[nextIndex];
    
    // Update button icon
    const icons = {
        'armenian': '🇦🇲',
        'russian': '🇷🇺',
        'english': '🇺🇸'
    };
    languageBtn.textContent = icons[currentLanguage];
    
    // Update interface text
    updateInterfaceLanguage();
    
    // Show confirmation message
    if (soundEnabled) {
        speakText(translations[currentLanguage].languageChanged);
    }
}

function toggleTTS() {
    useOpenAI = !useOpenAI;
    
    // Update button appearance
    if (useOpenAI) {
        ttsToggleBtn.classList.add('active');
        ttsToggleBtn.textContent = '🤖';
        ttsToggleBtn.title = 'Using AI TTS (click to switch to Web Speech)';
    } else {
        ttsToggleBtn.classList.remove('active');
        ttsToggleBtn.textContent = '🎤';
        ttsToggleBtn.title = 'Using Web Speech (click to switch to AI TTS)';
    }
    
    // Show confirmation message
    if (soundEnabled) {
        const message = useOpenAI ? 'AI TTS enabled' : 'Web Speech enabled';
        speakText(message);
    }
}

function updateInterfaceLanguage() {
    const t = translations[currentLanguage];
    
    // Update title
    document.querySelector('.title').textContent = t.title;
    
    // Update menu buttons
    document.querySelector('.learn-btn .btn-text').textContent = t.learn;
    document.querySelector('.test-btn .btn-text').textContent = t.test;
    document.querySelector('.settings-btn .btn-text').textContent = t.settings;
    
    // Update continent titles
    const continentNames = {
        'europe': t.europe,
        'asia': t.asia,
        'africa': t.africa,
        'americas': t.americas,
        'oceania': t.oceania
    };
    
    // Update back buttons
    document.querySelectorAll('.back-btn').forEach(btn => {
        btn.textContent = t.back;
    });
    
    // Update modal content
    const capitalElement = document.querySelector('.capital');
    if (capitalElement) {
        capitalElement.textContent = `${t.capital}: `;
    }
    
    const audioBtn = document.querySelector('.audio-btn');
    if (audioBtn) {
        audioBtn.textContent = t.listen;
    }
    
    // Update test elements
    const testQuestion = document.getElementById('testQuestion');
    if (testQuestion) {
        testQuestion.textContent = t.whichCountry;
    }
    
    const nextBtn = document.querySelector('.next-btn');
    if (nextBtn) {
        nextBtn.textContent = t.next;
    }
    
    // Update settings
    const volumeLabel = document.querySelector('label[for="volumeSlider"]');
    if (volumeLabel) {
        volumeLabel.textContent = t.volume;
    }
    
    const difficultyLabel = document.querySelector('label[for="difficultySelect"]');
    if (difficultyLabel) {
        difficultyLabel.textContent = t.difficulty;
    }
    
    const difficultyOptions = document.querySelectorAll('#difficultySelect option');
    if (difficultyOptions.length >= 3) {
        difficultyOptions[0].textContent = t.easy;
        difficultyOptions[1].textContent = t.medium;
        difficultyOptions[2].textContent = t.hard;
    }
    
    // Update continent section title
    const continentTitle = document.getElementById('continentTitle');
    if (continentTitle && currentContinent) {
        continentTitle.textContent = continentNames[currentContinent] || t.selectContinent;
    }
    
    // Update country names in the current view
    updateCountryNames();
}

function updateCountryNames() {
    const t = translations[currentLanguage];
    
    // Update country names in countries grid
    document.querySelectorAll('.country-name').forEach(element => {
        const armenianName = element.textContent;
        const translatedName = t.countries[armenianName] || armenianName;
        element.textContent = translatedName;
    });
    
    // Update country names in modal
    const countryNameElement = document.getElementById('countryName');
    if (countryNameElement) {
        const armenianName = countryNameElement.textContent;
        const translatedName = t.countries[armenianName] || armenianName;
        countryNameElement.textContent = translatedName;
    }
    
    // Update country names in test options
    document.querySelectorAll('.test-option').forEach(element => {
        const text = element.textContent;
        // Extract country name (remove emoji and space)
        const countryName = text.replace(/^[^\s]+\s/, '');
        const translatedName = t.countries[countryName] || countryName;
        const emoji = text.match(/^[^\s]+/)?.[0] || '';
        element.textContent = `${emoji} ${translatedName}`;
    });
}

function testVoices() {
    if (!soundEnabled) return;
    
    const voices = speechSynthesis.getVoices();
    console.log('Available voices:', voices.map(v => `${v.name} (${v.lang})`));
    
    // Test different voices with a sample text
    const testText = currentLanguage === 'armenian' ? 
        createAdvancedArmenianText('Հայաստան, մայրաքաղաք Երևան') : 
        'Armenia, capital Yerevan';
    
    let voiceIndex = 0;
    
    function testNextVoice() {
        if (voiceIndex >= voices.length) {
            console.log('Voice testing completed');
            return;
        }
        
        const voice = voices[voiceIndex];
        console.log(`Testing voice ${voiceIndex + 1}/${voices.length}: ${voice.name} (${voice.lang})`);
        
        const utterance = new SpeechSynthesisUtterance(testText);
        utterance.voice = voice;
        utterance.volume = volume;
        utterance.rate = 0.8;
        utterance.pitch = 0.9;
        
        utterance.onend = () => {
            voiceIndex++;
            setTimeout(testNextVoice, 1000); // Wait 1 second between voices
        };
        
        speechSynthesis.speak(utterance);
    }
    
    testNextVoice();
}

// OpenAI TTS Functions
async function speakWithOpenAI(text, language) {
    try {
        // For now, we'll use a simple approach with pre-recorded audio files
        // In a real implementation, you would call OpenAI's TTS API
        console.log('OpenAI TTS requested:', text, 'in', language);
        
        // Try to find a pre-recorded audio file
        const audioFile = getAudioFile(text, language);
        if (audioFile) {
            playAudioFile(audioFile);
        } else {
            // Fallback to Web Speech API
            speakWithWebSpeech(text, language);
        }
    } catch (error) {
        console.error('OpenAI TTS error:', error);
        // Fallback to Web Speech API
        speakWithWebSpeech(text, language);
    }
}

function speakWithWebSpeech(text, language) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = language;
        utterance.volume = volume;
        utterance.rate = 0.8;
        utterance.pitch = 0.9;
        
        // Add event listeners for better control
        utterance.onstart = () => {
            console.log('Web Speech started:', text);
        };
        
        utterance.onerror = (event) => {
            console.error('Web Speech error:', event.error);
        };
        
        // Wait for voices to load
        const speak = () => {
            const voices = speechSynthesis.getVoices();
            
            // Try to find the most natural voice for the target language
            let targetVoice = null;
            
            // Priority list of preferred voices (more natural sounding)
            const preferredVoices = [
                'Google UK English Female',
                'Google UK English Male', 
                'Google US English Female',
                'Google US English Male',
                'Microsoft Zira Desktop',
                'Microsoft David Desktop',
                'Samantha',
                'Karen',
                'Anna',
                'Alex',
                'Victoria',
                'Daniel',
                'Moira',
                'Tessa',
                'Veena',
                'Rishi',
                'Amélie',
                'Thomas',
                'Carmit',
                'Lekha',
                'Mariska',
                'Monica',
                'Nora',
                'Paulina',
                'Satu',
                'Sin-ji',
                'Ting-Ting',
                'Yuri'
            ];
            
            // First try to find a preferred voice
            for (const preferredName of preferredVoices) {
                targetVoice = voices.find(voice => 
                    voice.name === preferredName && 
                    voice.lang.startsWith(language.split('-')[0])
                );
                if (targetVoice) break;
            }
            
            // If no preferred voice found, try to find any female voice
            if (!targetVoice) {
                targetVoice = voices.find(voice => 
                    voice.lang.startsWith(language.split('-')[0]) &&
                    (voice.name.toLowerCase().includes('female') || 
                     voice.name.toLowerCase().includes('woman') ||
                     voice.name.toLowerCase().includes('girl'))
                );
            }
            
            // If still no voice, try any voice for the language
            if (!targetVoice) {
                targetVoice = voices.find(voice => voice.lang.startsWith(language.split('-')[0]));
            }
            
            // If still no voice, try any available voice
            if (!targetVoice && voices.length > 0) {
                targetVoice = voices[0];
            }
            
            if (targetVoice) {
                utterance.voice = targetVoice;
                console.log('Using voice:', targetVoice.name, 'for language:', language);
            }
            
            speechSynthesis.speak(utterance);
        };
        
        // If voices are already loaded, speak immediately
        if (speechSynthesis.getVoices().length > 0) {
            speak();
        } else {
            // Wait for voices to load
            speechSynthesis.onvoiceschanged = speak;
        }
    }
}

// Audio file management
const audioFiles = {
    // Armenian audio files
    'Հայաստան': 'audio/armenia.mp3',
    'Ռուսաստան': 'audio/russia.mp3',
    'Գերմանիա': 'audio/germany.mp3',
    'Ֆրանսիա': 'audio/france.mp3',
    'Իտալիա': 'audio/italy.mp3',
    'Իսպանիա': 'audio/spain.mp3',
    'Մեծ Բրիտանիա': 'audio/uk.mp3',
    'Նիդերլանդներ': 'audio/netherlands.mp3',
    'Բելգիա': 'audio/belgium.mp3',
    'Շվեյցարիա': 'audio/switzerland.mp3',
    'Ավստրիա': 'audio/austria.mp3',
    'Շվեդիա': 'audio/sweden.mp3',
    'Նորվեգիա': 'audio/norway.mp3',
    'Դանիա': 'audio/denmark.mp3',
    'Ֆինլանդիա': 'audio/finland.mp3',
    'Լեհաստան': 'audio/poland.mp3',
    'Չեխիա': 'audio/czech.mp3',
    'Հունգարիա': 'audio/hungary.mp3',
    'Ռումինիա': 'audio/romania.mp3',
    'Բուլղարիա': 'audio/bulgaria.mp3',
    'Հունաստան': 'audio/greece.mp3',
    'Թուրքիա': 'audio/turkey.mp3',
    'Ուկրաինա': 'audio/ukraine.mp3',
    'Բելառուս': 'audio/belarus.mp3',
    'Լիտվա': 'audio/lithuania.mp3',
    'Լատվիա': 'audio/latvia.mp3',
    'Էստոնիա': 'audio/estonia.mp3',
    'Իռլանդիա': 'audio/ireland.mp3',
    'Պորտուգալիա': 'audio/portugal.mp3',
    'Լյուքսեմբուրգ': 'audio/luxembourg.mp3',
    'Մալթա': 'audio/malta.mp3',
    'Կիպրոս': 'audio/cyprus.mp3',
    'Սլովակիա': 'audio/slovakia.mp3',
    'Սլովենիա': 'audio/slovenia.mp3',
    'Խորվաթիա': 'audio/croatia.mp3',
    'Սերբիա': 'audio/serbia.mp3',
    'Բոսնիա և Հերցեգովինա': 'audio/bosnia.mp3',
    'Չեռնոգորիա': 'audio/montenegro.mp3',
    'Ալբանիա': 'audio/albania.mp3',
    'Հյուսիսային Մակեդոնիա': 'audio/macedonia.mp3',
    
    // Capitals
    'Երևան': 'audio/yerevan.mp3',
    'Մոսկվա': 'audio/moscow.mp3',
    'Բեռլին': 'audio/berlin.mp3',
    'Փարիզ': 'audio/paris.mp3',
    'Հռոմ': 'audio/rome.mp3',
    'Մադրիդ': 'audio/madrid.mp3',
    'Լոնդոն': 'audio/london.mp3',
    'Ամստերդամ': 'audio/amsterdam.mp3',
    'Բրյուսել': 'audio/brussels.mp3',
    'Բեռն': 'audio/bern.mp3',
    'Վիեննա': 'audio/vienna.mp3',
    'Ստոկհոլմ': 'audio/stockholm.mp3',
    'Օսլո': 'audio/oslo.mp3',
    'Կոպենհագեն': 'audio/copenhagen.mp3',
    'Հելսինկի': 'audio/helsinki.mp3',
    'Վարշավա': 'audio/warsaw.mp3',
    'Պրահա': 'audio/prague.mp3',
    'Բուդապեշտ': 'audio/budapest.mp3',
    'Բուխարեստ': 'audio/bucharest.mp3',
    'Սոֆիա': 'audio/sofia.mp3',
    'Աթենք': 'audio/athens.mp3',
    'Անկարա': 'audio/ankara.mp3',
    'Կիև': 'audio/kyiv.mp3',
    'Մինսկ': 'audio/minsk.mp3',
    'Վիլնյուս': 'audio/vilnius.mp3',
    'Ռիգա': 'audio/riga.mp3',
    'Տալլին': 'audio/tallinn.mp3',
    'Դուբլին': 'audio/dublin.mp3',
    'Լիսաբոն': 'audio/lisbon.mp3',
    'Վալետա': 'audio/valletta.mp3',
    'Նիկոսիա': 'audio/nicosia.mp3',
    'Բրատիսլավա': 'audio/bratislava.mp3',
    'Լյուբլյանա': 'audio/ljubljana.mp3',
    'Զագրեբ': 'audio/zagreb.mp3',
    'Բելգրադ': 'audio/belgrade.mp3',
    'Սարաևո': 'audio/sarajevo.mp3',
    'Պոդգորիցա': 'audio/podgorica.mp3',
    'Տիրանա': 'audio/tirana.mp3',
    'Սկոպիե': 'audio/skopje.mp3',
    
    // System messages
    'Ձայնը միացված է': 'audio/sound_on.mp3',
    'Ձայնը անջատված է': 'audio/sound_off.mp3',
    'Լեզուն փոխվել է հայերեն': 'audio/lang_armenian.mp3',
    'Լեզուն փոխվել է ռուսերեն': 'audio/lang_russian.mp3',
    'Լեզուն փոխվել է անգլերեն': 'audio/lang_english.mp3',
    'Ճիշտ է!': 'audio/correct.mp3',
    'Սխալ է': 'audio/incorrect.mp3',
    'մայրաքաղաք': 'audio/capital.mp3'
};

function getAudioFile(text, language) {
    // Try to find exact match first
    if (audioFiles[text]) {
        return audioFiles[text];
    }
    
    // Try to find partial match for compound text
    for (const [key, value] of Object.entries(audioFiles)) {
        if (text.includes(key)) {
            return value;
        }
    }
    
    return null;
}

function playAudioFile(audioPath) {
    const audio = new Audio(audioPath);
    audio.volume = volume;
    
    audio.onloadstart = () => {
        console.log('Loading audio:', audioPath);
    };
    
    audio.oncanplaythrough = () => {
        console.log('Playing audio:', audioPath);
        audio.play();
    };
    
    audio.onerror = (error) => {
        console.error('Audio error:', error, 'for file:', audioPath);
        // Fallback to Web Speech API
        speakWithWebSpeech(textToSpeak, targetLang);
    };
    
    audio.load();
}

// Load voices when available
if ('speechSynthesis' in window) {
    speechSynthesis.onvoiceschanged = function() {
        // Voices are loaded - debug info
        const voices = speechSynthesis.getVoices();
        console.log('Available voices:', voices.map(v => `${v.name} (${v.lang})`));
        
        // Check for Armenian voices
        const armenianVoices = voices.filter(v => 
            v.lang.startsWith('hy') || 
            v.lang.includes('armenian') ||
            v.name.toLowerCase().includes('armenian')
        );
        console.log('Armenian voices found:', armenianVoices.map(v => `${v.name} (${v.lang})`));
    };
}
