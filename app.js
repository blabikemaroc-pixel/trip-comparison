document.addEventListener('DOMContentLoaded', () => {
    const flightPriceIntl = 3706;
    const domesticFlights = {
        'bodrum': 862,
        'antalya': 1057
    };

    // Elements
    const tabs = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    const summaryCityLabel = document.getElementById('current-city-label');
    const summaryCityName = document.getElementById('current-city-name');
    const summaryNights = document.getElementById('summary-nights');
    const summaryIstanbul = document.getElementById('summary-istanbul');
    const summaryHotel = document.getElementById('summary-hotel');
    const summaryActivities = document.getElementById('summary-activities');
    const summaryTotal = document.getElementById('summary-total');

    // Listeners
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            const targetId = tab.getAttribute('data-tab');
            document.getElementById(targetId).classList.add('active');
            
            const cityName = targetId.charAt(0).toUpperCase() + targetId.slice(1);
            summaryCityLabel.textContent = cityName;
            summaryCityName.textContent = cityName;
            
            calculateTotal(targetId);
        });
    });

    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('change', () => {
            const currentTab = document.querySelector('.tab-btn.active').getAttribute('data-tab');
            calculateTotal(currentTab);
        });
    });

    // Make external links clickable without triggering the radio button
    const links = document.querySelectorAll('.external-link');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    });

    function calculateTotal(city) {
        // Istanbul (2 nights)
        let istanbulPricePerNight = 0;
        
        // Update selection styling for Istanbul hotels
        document.querySelectorAll('.hotel-option').forEach(opt => opt.classList.remove('selected'));
        const selectedIstanbul = document.querySelector('input[name="istanbul-hotel"]:checked');
        if (selectedIstanbul) {
            selectedIstanbul.closest('.hotel-option').classList.add('selected');
            istanbulPricePerNight = parseInt(selectedIstanbul.value);
        }
        const totalIstanbul = istanbulPricePerNight * 2;

        // Destination
        const nights = parseInt(document.getElementById(`${city}-nights`).value) || 0;
        
        let hotelPricePerNight = 0;
        const selectedHotel = document.querySelector(`input[name="${city}-hotel"]:checked`);
        if (selectedHotel) {
            hotelPricePerNight = parseInt(selectedHotel.value);
        }

        let activitiesTotal = 0;
        const selectedActivities = document.querySelectorAll(`input[name="${city}-activity"]:checked`);
        selectedActivities.forEach(act => {
            activitiesTotal += parseInt(act.value);
        });

        // Istanbul Activities
        let istanbulActivitiesTotal = 0;
        document.querySelectorAll('input[name="istanbul-activity"]:checked').forEach(checkbox => {
            istanbulActivitiesTotal += parseInt(checkbox.value);
        });

        // Food Budget
        const foodBudgetPerDay = parseInt(document.getElementById('food-budget').value) || 0;
        const totalDays = nights + 2; // 2 days in Istanbul + nights in destination
        const totalFood = foodBudgetPerDay * totalDays;

        // Calculations
        const flightPriceDomestic = domesticFlights[city];
        const totalFlights = flightPriceIntl + flightPriceDomestic;
        const totalHotel = hotelPricePerNight * nights;
        const finalIstanbulTotal = totalIstanbul + istanbulActivitiesTotal;
        const grandTotal = totalFlights + finalIstanbulTotal + totalHotel + activitiesTotal + totalFood;

        // Update UI
        document.getElementById('summary-flight').textContent = `${totalFlights.toLocaleString('fr-FR')} MAD`;
        summaryIstanbul.textContent = `${finalIstanbulTotal.toLocaleString('fr-FR')} MAD`;
        summaryNights.textContent = nights;
        summaryHotel.textContent = `${totalHotel.toLocaleString('fr-FR')} MAD`;
        summaryActivities.textContent = `${activitiesTotal.toLocaleString('fr-FR')} MAD`;
        document.getElementById('summary-food').textContent = `${totalFood.toLocaleString('fr-FR')} MAD`;
        summaryTotal.textContent = `${grandTotal.toLocaleString('fr-FR')} MAD`;
    }

    // Initial calculation
    calculateTotal('bodrum');
});
