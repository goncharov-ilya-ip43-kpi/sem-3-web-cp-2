const changeHtml = async function(htmlPath) {
    const response = await fetch(htmlPath);
    const html = await response.text();
    document.open();
    document.write(html);
    document.close();
}

const question = prompt("Would you like to see grid version of the site (1), flexbox (2) or table (3)?");
switch (question) {
    case "1":
        await changeHtml("index-grid.html");
        break;
    case "2":
        await changeHtml("index-flex.html");
        break;
    case "3":
        await changeHtml("index-table.html");
        break;
    default:
        alert("This variant is not right. Reload page to choose new one!");
        break;
}