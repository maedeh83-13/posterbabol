let tg=window.Telegram.WebApp;
tg.ready();
tg.expand();
tg.setHeaderColor('#000000')

const shareBtn=document.getElementById('shareBtn');
if (shareBtn){
    shareBtn.addEventListener('click', async()=>{
        const shareDate={
            title:'درگاه هوشمند کانون های فرهنگی دانشگاه بابل',
            text:'دسترسی سریع به کانال های کانون فرهنگی',
            url:''
        }

    })
}
if (navigator.share){
    try{
        await navigator.share(shareData)
    }catch(error){
        console.log('اشتراک گذاری لغو شد یا خطایی رخ داد')
    }
}else{
    try{
        await navigator.clipboard.writeText();
        alert('لینک با موفقیت کپی شد')
    }catch(error){
        alert('امکان کپی خودکار وجود ندارد.دستی کپی کنید')

    }
}
const kanoonData={
    'helal':{link:'https://t.me/helal_mubabol'},
    'hiva':{link:'https://t.me/shermubabol'},
    
    'hodhod':{link:'https://t.me/quran_bums'},
    'saba':{link:'https://t.me/Music_BUMS'},
    'mahor':{link:'https://t.me/honar_mubabol'},
    'shabahang':{link:'https://t.me/mubabol_mazandaran'},
    'samar':{link:'https://t.me/mubabol_theater'},


}
const allcard=document.querySelectorAll('.clubs-card')
allcard.forEach(card=>{
    card.addEventListener('click',()=>{
        if(window.Telegram && window.Telegram.WebApp){
            window.Telegram.WebApp.HapticFeedback.selectionChanged();
        }
        createSpark(e.pageX, e.pageY)
        const info=kanoonData[card.id];
        if(info){
            window.Telegram.WebApp.openTelegramLink(info.link);

        }else{
            console.log("این کارت هنوز تنظیم نشده است")
        }
    })
})
function createSpark(x,y){
    const spark=document.createElement('div');
    spark.className='spark';
    spark.style.left=`${x}px` ;
    spark.style.top=`${y}px` ;
    document.body.appendChild(spark);
    spark.addEventListener.apply('animationed',()=>{
        spark.remove();
    });
}
