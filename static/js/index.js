let main = function () {
  let $div = $(`div`);

  let func_id;
  $div.click(() => {
    let $a = $(`
      <a href="https://www.acwing.com">
        acwings
      </a>`);
    $div.append($a);
    console.log();
  });
};

export { main };
