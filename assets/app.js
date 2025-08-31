/*
 * Welcome to your app's main JavaScript file!
 *
 * We recommend including the built version of this JavaScript file
 * (and its CSS file) in your base layout (base.html.twig).
 */

// any CSS you import will output into a single css file (app.css in this case)
import './styles/app.scss';

// jquery
const $ = require("jquery");
global.$ = global.jQuery = $;

// axios
import axios from "axios";
global.axios = axios;

// moment
import moment from 'moment';
window.moment = moment;

// sweet alert 2
import Swal from 'sweetalert2';
window.Swal = Swal;

const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.addEventListener('mouseenter', Swal.stopTimer);
    toast.addEventListener('mouseleave', Swal.resumeTimer);
  },
});
window.Toast = Toast;

const swalWithBootstrapButtons = Swal.mixin({
  customClass: {
    confirmButton: 'btn btn-danger mr-2 btn sySweetStyle',
    cancelButton: 'btn btn-secondary btn sySweetStyle',
  },
  buttonsStyling: false,
});
window.swalWithBootstrapButtons = swalWithBootstrapButtons;

// smooth scroll
import SmoothScroll from 'smooth-scroll';

window.SmoothScroll = SmoothScroll;

const scroll = new SmoothScroll('a[href*="#"]', {
  speed: 500,
  speedAsDuration: true,
  offset: 80,
});

// fos routing
import Routing from "fos-router";
window.Routing = Routing;

// excel
const XLSX = require("xlsx");
global.XLSX = XLSX;

// Import Bootstrap JS (includes Popper)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/css/bootstrap.min.css';

// font-awesome
import '@fortawesome/fontawesome-free/css/all.min.css';

// select2
require("select2");
require("select2/dist/css/select2.css");
// import 'select2/dist/js/i18n/fr.js';

// Import core DataTables and Bootstrap 5 styling
import 'datatables.net-bs5';
import 'datatables.net-bs5/css/dataTables.bootstrap5.min.css';

import datatablesFrench from './includes/datatables_french.json';
window.datatablesFrench = datatablesFrench;

// ladda
require("ladda/dist/ladda.min.css");
import * as Ladda from "ladda";
global.Ladda = Ladda;

// Import Notyf JS and CSS
import { Notyf } from 'notyf';
import 'notyf/notyf.min.css';

const notyf = new Notyf({
    position: {
        x: 'right',
        y: 'top',
    },
    duration: 5000,
    types: [
        {
            type: 'info',
            background: '#0948B3',
            icon: {
                className: 'fas fa-info-circle',
                tagName: 'span',
                color: '#fff',
            },
        },
        {
            type: 'warning',
            background: '#F5B759',
            icon: {
                className: 'fas fa-exclamation-triangle',
                tagName: 'span',
                color: '#fff',
            },
        },
    ],
    dismissible: true,
});

window.notyf = notyf;

$(document).ready(function() {
    $(".select").select2();
    // sidebar toggler
    $(".sidebar-header .sidebar-toggler").click(function() {
        $(".sidebar").toggleClass("collapsed");
    });
});
