(function () {
	var actionSelect = document.getElementById('expiry_action');
	var categoryRow = document.getElementById('expiry-category-row');

	function toggleCategoryRow() {
		if (!actionSelect || !categoryRow) {
			return;
		}

		categoryRow.style.display = actionSelect.value === 'category' ? 'table-row' : 'none';
	}

	// Settings-page toggle: only relevant when the expiry action dropdown exists.
	if (actionSelect && categoryRow) {
		actionSelect.addEventListener('change', toggleCategoryRow);
		toggleCategoryRow();
	}

	// Metabox "Remove expiry" button: bind independently so it works on post edit
	// screens even when the settings-page elements above are absent.
	var removeButton = document.getElementById('mscpe_remove_expiry');
	var dateInput = document.getElementById('mscpe_expiry_date');
	var timeInput = document.getElementById('mscpe_expiry_time');

	if (removeButton && dateInput && timeInput) {
		removeButton.addEventListener('click', function () {
			dateInput.value = '';
			timeInput.value = '';
		});
	}
})();
