// script.js
$(document).ready(function() {
    // 1. Smooth Scrolling para enlaces de navegación
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - $('.header-content').outerHeight() // Ajusta por la altura del header fijo
            }, 800);
        }
    });

    // 2. Botón "Volver Arriba"
    var backToTopButton = $('#backToTopBtn');

    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) { // Muestra el botón después de hacer scroll 300px
            backToTopButton.fadeIn();
        } else {
            backToTopButton.fadeOut();
        }
    });

    backToTopButton.on('click', function() {
        $('html, body').animate({scrollTop: 0}, 800);
        return false;
    });

    // 3. Gestión de Tareas (Añadir, Marcar/Desmarcar, Eliminar)
    $('#addTaskBtn').on('click', function() {
        var description = $('#newTaskDescription').val().trim();
        var date = $('#newTaskDate').val();

        if (description === '' || date === '') {
            alert('Por favor, ingresa una descripción y una fecha para la tarea.');
            return;
        }

        var listItem = `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                    <input class="form-check-input me-1" type="checkbox" id="task-${Date.now()}">
                    <label class="form-check-label" for="task-${Date.now()}">${description} <span class="badge bg-secondary ms-2">${date}</span></label>
                </div>
                <button class="btn btn-danger btn-sm delete-task-btn"><i class="fas fa-trash-alt"></i></button>
            </li>
        `;
        $('#taskList').append(listItem);

        $('#newTaskDescription').val(''); // Limpiar campo
        $('#newTaskDate').val(''); // Limpiar campo
    });

    // Delegación de eventos para checkboxes y botones de eliminar (para elementos añadidos dinámicamente)
    $('#taskList').on('change', 'input[type="checkbox"]', function() {
        var listItem = $(this).closest('.list-group-item');
        if ($(this).is(':checked')) {
            listItem.addClass('list-group-item-success');
            listItem.find('label').addClass('text-decoration-line-through');
        } else {
            listItem.removeClass('list-group-item-success');
            listItem.find('label').removeClass('text-decoration-line-through');
        }
    });

    $('#taskList').on('click', '.delete-task-btn', function() {
        if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
            $(this).closest('.list-group-item').remove();
        }
    });

    // 4. Filtrado de Recursos (Categorías)
    $('.btn-category').on('click', function() {
        $('.btn-category').removeClass('active');
        $(this).addClass('active');

        var filter = $(this).data('filter'); // 'all', 'matematicas', 'programacion', etc.

        $('#resourceList .col').each(function() {
            var category = $(this).data('category');
            if (filter === 'all' || category === filter) {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    });

    // 5. Placeholder para futuras integraciones (Ej: FullCalendar)
    // if (typeof FullCalendar !== 'undefined') {
    //     // Código para inicializar FullCalendar aquí
    //     var calendarEl = document.getElementById('fullcalendar-placeholder');
    //     var calendar = new FullCalendar.Calendar(calendarEl, {
    //         initialView: 'dayGridMonth',
    //         locale: 'es', // Idioma español
    //         events: [
    //             // Aquí irían tus eventos, por ejemplo:
    //             { title: 'Entrega Proyecto UniHelp', date: '2025-07-25' },
    //             { title: 'Examen Final Programación', date: '2025-08-10' }
    //         ]
    //     });
    //     calendar.render();
    // }
});