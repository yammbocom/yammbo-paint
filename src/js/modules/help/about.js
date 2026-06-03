import config from './../../config.js';
import Dialog_class from './../../libs/popup.js';

class Help_about_class {

	constructor() {
		this.POP = new Dialog_class();
	}

	//about
	about() {
		var email = '';	
		
		var settings = {
			title: 'About',
			params: [
				{title: "", html: '<img style="width:64px;" class="about-logo" alt="" src="images/logo-colors.png" />'},
				{title: "Name:", html: '<span class="about-name">Yammbo Paint</span>'},
				{title: "Version:", value: VERSION},
				{title: "Description:", value: "Free online image editor \u2014 100% in your browser."},
				{title: "Based on:", html: 'miniPaint by ViliusL (MIT) \u2014 <a href="https://github.com/viliusle/miniPaint">github.com/viliusle/miniPaint</a>'},
				{title: "Source:", html: '<a href="https://github.com/yammbocom/yammbo-paint">github.com/yammbocom/yammbo-paint</a>'},
				{title: "Website:", html: '<a href="https://paint.yammbo.com/">paint.yammbo.com</a>'},
			],
		};
		this.POP.show(settings);
	}

}

export default Help_about_class;
