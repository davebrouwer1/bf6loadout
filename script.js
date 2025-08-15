document.getElementById('loadout-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const primaryWeapon = document.getElementById('primary-weapon').value;
    const secondaryWeapon = document.getElementById('secondary-weapon').value;
    const gadget1 = document.getElementById('gadget1').value;
    const gadget2 = document.getElementById('gadget2').value;

    const loadoutOutput = document.getElementById('loadout-output');
    loadoutOutput.innerHTML = `
        <h3>Your Custom Loadout</h3>
        <p><strong>Primary Weapon:</strong> ${primaryWeapon}</p>
        <p><strong>Secondary Weapon:</strong> ${secondaryWeapon}</p>
        <p><strong>Gadget 1:</strong> ${gadget1}</p>
        <p><strong>Gadget 2:</strong> ${gadget2}</p>
    `;
});
