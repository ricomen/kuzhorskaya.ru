/* JS Document */

/******************************

[Table of Contents]

1. Vars and Inits
2. Set Header
3. Init Header Search
4. Init Menu
5. Init Timer
6. Init Lightbox


******************************/

// hide/show donations table rows
var donationTableRows = $('.js-table-donations tr');
var startRow = 20;
$('.js-donations-show-more').unbind('click').bind('click', function () {
    $.each(donationTableRows, function (i, val) {
		if(i < startRow){
			$(this).show();
		}
    });
    startRow += 10;
    console.log('click');
    return false;
});

//scroll to anchor
$('a[href*="#anchor"]:not([href="#"])').click(function () {
    var target = $(this.hash);
    $('html,body').stop().animate({
        scrollTop: target.offset().top - 120
    }, 'linear');
});
jQuery(document).ready(function ($) {
    var hash = window.location.hash
    if (hash == '' || hash == '#' || hash == undefined) return false;
    var target = $(hash);
    headerHeight = 120;
    target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
    if (target.length) {
        $('html,body').animate({
            scrollTop: target.offset().top - 125 //offsets for fixed header
        }, 'linear');

    }
});

// to top button
$(function () {
    const toTopBtn = $('.js-to-top-btn');
    var topOffset;
    toTopBtn.fadeOut(0);
    toTopBtn.click(function () {
        // скорость скролла
        const speed = 1000;
        // место скролла
        const top = $('body').offset().top;
        $('html, body').animate({scrollTop: top}, speed);
        return false;
    });
    $(window).on('scroll', function () {
        topOffset = $(this).scrollTop();
        if (topOffset > 500) {
            toTopBtn.fadeIn(1);
        } else {
            toTopBtn.fadeOut(1);
        }
    });
});

// highlight active menu item
var url = window.location.pathname;

if(url === '/'){

}else{
    url = url.replace(/^\//,'');
}
$( ".main_nav_contaner a" ).each(function(index) {
    if (url.indexOf($(this).attr('href')) >= 0){
        $(this).addClass('active');
        $(this).parents('li').addClass('active');
    }
});



  $('.video-carousel').slick({
    autoplay: false,  
    infinite: true, 
    slidesToShow: 3, 
    slidesToScroll: 1,  
  dots: true,
    arrows: true,
     responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 420,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
  });
  
  
  

    if($('.js-carousel-svidetelstva').length){
        $('.js-carousel-svidetelstva').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: false,
        arrows: true,
        responsive: [
            {
                breakpoint: 550,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 420,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    });
    }
    
    // fancybox 3 on Russian
    $.fancybox.defaults.i18n.ru = {
        CLOSE: "Закрыть",
        NEXT: "Далее",
        PREV: "Назад",
        ERROR: "Запрошенное содержимое не может быть загружено. <br/> Пожалуйста, повторите попытку позже.",
        PLAY_START: "Запуск слайд-шоу",
        PLAY_STOP: "Остановить слайд-шоу",
        FULL_SCREEN: "На весь экран",
        THUMBS: "Галерея",
        DOWNLOAD: "Скачать",
        SHARE: "Поделиться",
        ZOOM: "Увеличить"
    };
    $.fancybox.defaults.lang = 'ru';
$.fancybox.defaults.touch = false; 


$(document).ready(function()
{
	"use strict";

	/* 

	1. Vars and Inits

	*/

	var header = $('.header');
	var hamb = $('.hamburger');
	var menuActive = false;
	var menu = $('.menu');

	setHeader();

	$(window).on('resize', function()
	{
		setHeader();
	});

	$(document).on('scroll', function()
	{
		setHeader();
	});

	initHeaderSearch();
	initMenu();
	initTimer();
	// initLightbox();

	/* 

	2. Set Header

	*/

	function setHeader()
	{
		if($(window).scrollTop() > 100)
		{
			header.addClass('scrolled');
		}
		else
		{
			header.removeClass('scrolled');
		}
	}

	/* 

	3. Init Header Search

	*/

	function initHeaderSearch()
	{
		if($('.search_button').length)
		{
			$('.search_button').on('click', function()
			{
				if($('.header_search_container').length)
				{
					$('.header_search_container').toggleClass('active');
				}
			});
		}
	}

	/* 

	4. Init Menu

	*/

	function initMenu()
	{
		if(hamb.length)
		{
			if(menu.length)
			{
				hamb.on('click', function()
				{
					if(menuActive)
					{
						closeMenu();
					}
					else
					{
						openMenu();
					}
				});	

				$('.menu_close').on('click', function()
				{
					if(menuActive)
					{
						closeMenu();
					}
					else
					{
						openMenu();
					}
				});
			}
		}
	}

	function closeMenu()
	{
		menu.removeClass('active');
		menuActive = false;
	}

	function openMenu()
	{
		menu.addClass('active');
		menuActive = true;
	}

	/* 

	5. Init Timer

	*/

	function initTimer()
	{
		if($('.event_timer').length)
    	{
    		// Uncomment line below and replace date
	    	// var target_date = new Date("April 7, 2018").getTime();

	    	// comment lines below
	    	var date = new Date();
	    	date.setDate(date.getDate() + 3);
	    	var target_date = date.getTime();
	    	//----------------------------------------
	 
			// variables for time units
			var days, hours, minutes, seconds;

			var d = $('#day');
			var h = $('#hour');
			var m = $('#minute');
			var s = $('#second');

			setInterval(function ()
			{
			    // find the amount of "seconds" between now and target
			    var current_date = new Date().getTime();
			    var seconds_left = (target_date - current_date) / 1000;
			 
			    // do some time calculations
			    days = parseInt(seconds_left / 86400);
			    seconds_left = seconds_left % 86400;
			     
			    hours = parseInt(seconds_left / 3600);
			    seconds_left = seconds_left % 3600;
			     
			    minutes = parseInt(seconds_left / 60);
			    seconds = parseInt(seconds_left % 60);

			    // display result
			    d.text(days);
			    h.text(hours);
			    m.text(minutes);
			    s.text(seconds); 
			 
			}, 1000);
    	}	
	}

	/*

	6. Init Lightbox

	*/

	// function initLightbox()
	// {
	// 	if($('.gallery_item').length)
	// 	{
	// 		$('.colorbox').colorbox(
	// 		{
	// 			rel:'colorbox',
	// 			photo: true,
	// 			maxWidth: '90%'
	// 		});
	// 	}
	// }

	$('.js-has-childs > a').on('click', function (e) {
		e.preventDefault();
		$('+ ul', this).toggle();
    })



    $(document).on('click','.js-form-donation__values-item', function(){
        $(this).parents('.cloud-donation').find('.price-input').val($(this).data('value'));
        //$('#cloud-donation .price-input').val($(this).data('value'));
    });


});
let metadata = {};
// CloudPayments
this.pay = function (formID) {
    var widget = new cp.CloudPayments();
    var data = {};
    var form = $('#'+formID);
    elSum = form.find('.cloud-donation-sum');
    elSumValueMin = elSum.attr('min');
    elName = form.find('.cloud-donation-name');
    elEmail = form.find('.cloud-donation-email');
    elSubscribeOneDay = form.find('.cloud-donation-subscribe-one-day');
    elSubscribeOneWeek = form.find('.cloud-donation-subscribe-one-week');
    elSubscribeOneMonth = form.find('.cloud-donation-subscribe-one-month');
    
    sum = parseFloat(elSum.val());
    // $('.form_submit_button').prop('disabled', sum <= 49);
    name = elName.val();
    email = elEmail.val();
    subscribeOneDay = elSubscribeOneDay.is(':checked');
    subscribeOneWeek = elSubscribeOneWeek.is(':checked');
    subscribeOneMonth = elSubscribeOneMonth.is(':checked');
    
    validationFail = false;
    elSum.siblings('.input-error').text('');
    elName.siblings('.input-error').text('');
    elEmail.siblings('.input-error').text('');
    
    if(!name){
        elName.siblings('.input-error').text('Поле «Имя» обязательное');
        validationFail = true;
    }
    if(/^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i.test(email)){}else{
        elEmail.siblings('.input-error').text('Поле «E-mail» введено не верно');
        validationFail = true;
    }    
    if(!email ){
        elEmail.siblings('.input-error').text('Поле «E-mail» обязательное');
        validationFail = true;
    }
    if (!sum) { // Add this check
        elSum.siblings('.input-error').text('Поле «Сумма» обязательное');
        validationFail = true;
    } else if(sum < elSumValueMin){
        elSum.siblings('.input-error').text('Сумма должна быть не менее ' + elSumValueMin + ' рублей');
        validationFail = true;
    }

   /* if(!sum){
        elSum.siblings('.input-error').text('Поле «Сумма22» обязательное')
        validationFail = true;
    }*/
    if(validationFail) return false;
    
    if(sum && name && email){
        $('.fancybox-close-small').click();
        data.CloudPayments = {};
        if (subscribeOneDay || subscribeOneWeek || subscribeOneMonth) { //включаем подписку
            var date = new Date();
            if(subscribeOneMonth){
                date.setMonth(date.getMonth() + 1); //следующий месяц
                date.setDate(date.getDate() - 1); //минус один день
                recurrent = { interval: 'Month', period: 1, startDate: date }; //один раз в месяц начиная со следующего месяца за минусом одного дня
            }
            if(subscribeOneWeek){
                date.setDate(date.getDate()+7);
                recurrent = { interval: 'Week', period: 1, startDate: date };
            }
            if(subscribeOneDay){
                date.setDate(date.getDate()+1);
                recurrent = { interval: 'Day', period: 1, startDate: date };
            }
            data.CloudPayments.recurrent = recurrent;
        }

        metadata = data;
        metadata.href = window.location.href;
        metadata.client_id = '';
        ym?.(57713599, 'getClientID', function(clientID) {
            metadata.client_id = clientID;
        });
        function ClientID() {    
            var match = document.cookie.match('(?:^|;)\\s*_ym_uid=([^;]*)');
            return (match) ? decodeURIComponent(match[1]) : false;
        }
        if (!metadata.client_id)
            metadata.client_id = ClientID();        
        metadata.goalName = 'click-donation-button';

        let pId = 'pk_27be6d336944c0903341f6e5d1c69';
        if (formID == 'donation'){
            pId = 'pk_d092b4a060558c51d8e2edbd7ba32';
        }
        widget.pay('auth',
            {
                publicId: pId,
                description: name,
                amount: sum,
                currency: 'RUB',
                accountId: email,
                email: email,
                skin: "mini",
                data: data,
                metadata: metadata,
            },
            {
                onSuccess: function (options) {
                    elSum.val('');
                    elName.val('');
                    elEmail.val('');
                    elSubscribeOneDay.prop('checked',false);
                    elSubscribeOneWeek.prop('checked',false);
                    elSubscribeOneMonth.prop('checked',false);
                    window.location.reload();
                    /*
                    $.ajax({
                        type: "POST",
                        url: '/theme/vendor/cloudpayments/saveTransaction.php',
                        dataType: 'json',
                        data: {transaction:options},
                        success: function(data)
                        {

                        },
                        error: function(jqXHR, textStatus, errorMessage) {
                            console.log(jqXHR);
                            console.log(textStatus);
                            console.log(errorMessage);
                        },
                    });
                    */
                },
                onFail: function (reason, options) {
                },
                onComplete: function (paymentResult, options) {
                    if(paymentResult.success){
                        goalParams = {
                            order_price: sum,
                            currency: "RUB"
                        }
                        //ym(57713599, 'reachGoal', 'click-donation-button', goalParams);
                    }
                }
            }
        )
    }else{
        console.log('no sum && name && email')
    }    
};

$("#unsubscribe-form").submit(function(e) {
    e.preventDefault();
    var form = $(this);
    var actionUrl = form.attr('action');
    $.ajax({
        type: "POST",
        url: actionUrl,
        dataType: 'json',
        data: form.serialize(),
        success: function(data)
        {
            if(data['success']){
                $('#unsubscribe-form-flash').html("<div class='alert alert-success mt-3'>"+data['message']+"</div>");
            }else{
                $('#unsubscribe-form-flash').html("<div class='alert alert-danger mt-3'>"+data['message']+"</div>");
            }
        },
        error: function(jqXHR, textStatus, errorMessage) {
            console.log(jqXHR);
            console.log(textStatus);
            console.log(errorMessage);
        },
    });
});    


$(document).ready(function() {
    $('a[href^="#a-"]').click(function(event) {
        var id = $(this).attr("href");
        var offset = 0;
        var target = $(id).offset().top - offset;
        $('html, body').animate({scrollTop:target}, 500);
        $('.fancybox-close-small').click();
        event.preventDefault();
    });
});

$(document).ready(function() {
    $('.js-cloud-payments-form-trigger').on('click', function(e){
        e.preventDefault();
        $('.js-cloud-payments-form-icon').fadeOut();
        $('.cloud-payments-overlay').fadeIn();
        $('.js-cloud-payments-form').addClass('cloud-payments-form--visible');
    });
    $('.js-cloud-payments-form__close, .cloud-payments-overlay').on('click', function(){
        $('.js-cloud-payments-form-trigger').fadeIn();
        $('.cloud-payments-overlay').fadeOut();
        $('.js-cloud-payments-form').removeClass('cloud-payments-form--visible');
    });
});