let draggedItem = null;

// When dragging starts
document.querySelectorAll('.item').forEach(item => {
    item.addEventListener('dragstart', () => {
        draggedItem = item;
    });
});

// Allow drop in boxes
document.querySelectorAll('.box').forEach(box => {
    box.addEventListener('dragover', e => {
        e.preventDefault();
    });

    box.addEventListener('drop', () => {
        if (draggedItem) {
            box.appendChild(draggedItem);
            draggedItem = null; 
        }
    });
});