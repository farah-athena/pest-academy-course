/* registers this lesson's illustrations with the shared player */
(function(){var A=window.PLAYER_API,C=window.COURSE;if(!A||!C||!C.images)return;for(var k in C.images){A.PHOTO[k]=["assets/img/ill/"+C.images[k][0],C.images[k][1]];}})();
