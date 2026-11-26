(() => {
  "use strict";
  const config = window.STORE_CONFIG;
  const $ = (selector) => document.querySelector(selector);
  const state = {
    sizeId: null,
    shoeSize: "",
    shoeColor: "",
    customColor: "",
    toppingIds: [],
    cart: [],
    payment: "",
    freight: null,
    pendingDemoOrderId: "",
    demoAddress: "",
  };
  const money = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  const safeSizes = Array.isArray(config.sizes)
    ? config.sizes.filter(
        (x) => x && x.id && Number.isFinite(x.price) && x.price >= 0,
      )
    : [];
  const safeToppings = Array.isArray(config.toppings)
    ? config.toppings.filter(
        (x) => x && x.id && Number.isFinite(x.price) && x.price >= 0,
      )
    : [];
  const maxToppings =
    Number.isInteger(config.maxToppings) && config.maxToppings >= 0
      ? config.maxToppings
      : 3;

  function total() {
    const size = safeSizes.find((x) => x.id === state.sizeId);
    return (
      (size?.price || 0) +
      state.toppingIds.reduce(
        (sum, id) => sum + (safeToppings.find((x) => x.id === id)?.price || 0),
        0,
      )
    );
  }
  function cartSubtotal() {
    return state.cart.reduce((sum, item) => sum + item.total, 0);
  }
  function pixDiscount() {
    return state.payment === "pix" ? Math.round(cartSubtotal() * 5) / 100 : 0;
  }
  function addBusinessDays(startDate, count) {
    const date = new Date(startDate);
    let added = 0;
    while (added < count) {
      date.setDate(date.getDate() + 1);
      if (date.getDay() !== 0 && date.getDay() !== 6) added++;
    }
    return date;
  }
  function renderSizes() {
    const container = $("#size-list");
    if (!safeSizes.length) {
      container.innerHTML =
        '<p class="config-error">Nenhum modelo está disponível no momento.</p>';
      return;
    }
    container.innerHTML = safeSizes
      .map(
        (size, index) => `
      <label class="size-option ${state.sizeId === size.id ? "selected" : ""}">
        <input type="radio" name="size" value="${escapeAttr(size.id)}" ${state.sizeId === size.id ? "checked" : ""}>
        <span class="size-volume">${String(index + 1).padStart(2, "0")}</span>
        <span class="size-copy"><strong>${escapeHtml(size.name)}</strong><small>${escapeHtml(size.detail || "")}</small></span>
        <strong class="option-price">${money.format(size.price)}</strong><span class="radio-mark" aria-hidden="true"></span>
      </label>`,
      )
      .join("");
    container.querySelectorAll('input[name="size"]').forEach((input) =>
      input.addEventListener("change", () => {
        state.sizeId = input.value;
        clearMessage();
        render();
      }),
    );
  }
  function renderToppings() {
    const container = $("#topping-list");
    $("#limit-label").textContent = `${maxToppings} acessórios`;
    $("#topping-hint").textContent =
      `Escolha até ${maxToppings} acessórios para o seu kit.`;
    $("#selection-count").textContent =
      `${state.toppingIds.length} / ${maxToppings}`;
    if (!safeToppings.length) {
      container.innerHTML =
        '<p class="config-error">Os acessórios serão publicados em breve.</p>';
      return;
    }
    container.innerHTML = safeToppings
      .map((item, i) => {
        const selected = state.toppingIds.includes(item.id);
        const atLimit = state.toppingIds.length >= maxToppings && !selected;
        return `<label class="topping-option ${selected ? "selected" : ""} ${atLimit ? "at-limit" : ""}">
        <input type="checkbox" value="${escapeAttr(item.id)}" ${selected ? "checked" : ""} ${atLimit ? "disabled" : ""}>
        <span class="topping-number">${String(i + 1).padStart(2, "0")}</span><span class="topping-copy"><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.detail || "")}</small></span>
        <span class="topping-price">${item.price === 0 ? "Incluso" : `+ ${money.format(item.price)}`}</span><span class="check-mark" aria-hidden="true">✓</span>
      </label>`;
      })
      .join("");
    container.querySelectorAll('input[type="checkbox"]').forEach((input) =>
      input.addEventListener("change", () => {
        if (input.checked && state.toppingIds.length >= maxToppings) {
          input.checked = false;
          showMessage(`Você pode escolher até ${maxToppings} acessórios.`);
          return;
        }
        state.toppingIds = input.checked
          ? [...state.toppingIds, input.value]
          : state.toppingIds.filter((id) => id !== input.value);
        clearMessage();
        render();
      }),
    );
  }
  function renderOrder() {
    const container = $("#order-items");
    const size = safeSizes.find((x) => x.id === state.sizeId);
    const lines = [];
    if (size)
      lines.push(
        `<div class="order-line"><span>${escapeHtml(size.name)}</span><strong>${money.format(size.price)}</strong></div>`,
      );
    const shoeSize = (config.shoeSizes || []).find(
      (x) => x.br === state.shoeSize,
    );
    if (shoeSize)
      lines.push(
        `<div class="order-line"><span>Numeração</span><strong>BR ${escapeHtml(shoeSize.br)} / US ${escapeHtml(shoeSize.us)}</strong></div>`,
      );
    if (chosenColor())
      lines.push(
        `<div class="order-line"><span>Cor</span><strong>${escapeHtml(chosenColor())}</strong></div>`,
      );
    state.toppingIds.forEach((id) => {
      const item = safeToppings.find((x) => x.id === id);
      if (item)
        lines.push(
          `<div class="order-line"><span>${escapeHtml(item.name)} <button class="remove-item" type="button" aria-label="Remover ${escapeAttr(item.name)}" data-remove="${escapeAttr(id)}">×</button></span><strong>${item.price === 0 ? "Incluso" : money.format(item.price)}</strong></div>`,
        );
    });
    container.innerHTML = lines.length
      ? lines.join("")
      : '<p class="empty-order">Seu kit começa<br>com um modelo.</p>';
    container.querySelectorAll("[data-remove]").forEach((button) =>
      button.addEventListener("click", () => {
        state.toppingIds = state.toppingIds.filter(
          (id) => id !== button.dataset.remove,
        );
        render();
      }),
    );
    $("#total").textContent = money.format(total());
    $("#mobile-total").textContent = money.format(cartSubtotal());
    $("#add-to-cart-button").disabled =
      !size || !state.shoeSize || !chosenColor();
    $("#send-note").textContent = $("#add-to-cart-button").disabled
      ? "Selecione modelo, numeração e cor para adicionar."
      : "Seu item está pronto para entrar no carrinho.";
    $("#reset-button").disabled = !lines.length;
    renderCart();
  }
  function render() {
    renderSizes();
    renderToppings();
    renderOrder();
  }
  function renderCart() {
    const container = $("#cart-items");
    const count = state.cart.length;
    $("#cart-count").textContent = String(count);
    $("#mobile-cart-count").textContent = String(count);
    $("#cart-count-label").textContent =
      `${count} ${count === 1 ? "item" : "itens"}`;
    container.innerHTML = count
      ? state.cart
          .map(
            (item, index) => `
      <article class="cart-line">
        <div class="cart-line-main"><strong>${escapeHtml(item.name)}</strong>
          <small>Numeração BR ${escapeHtml(item.br)} / US ${escapeHtml(item.us)} · ${escapeHtml(item.color)}${item.accessories.length ? `<br>Acessórios: ${item.accessories.map((x) => escapeHtml(x.name)).join(", ")}` : ""}</small>
        </div>
        <div class="cart-line-price"><span>${money.format(item.total)}</span><button class="cart-remove" type="button" aria-label="Remover ${escapeAttr(item.name)} do carrinho" data-cart-remove="${index}">×</button></div>
      </article>`,
          )
          .join("")
      : '<p class="empty-order">Seu carrinho está vazio.<br>Escolha um tênis para começar.</p>';
    container.querySelectorAll("[data-cart-remove]").forEach((button) =>
      button.addEventListener("click", () => {
        state.cart.splice(Number(button.dataset.cartRemove), 1);
        renderCart();
      }),
    );
    const subtotal = cartSubtotal(),
      discount = pixDiscount();
    $("#cart-subtotal").textContent = money.format(subtotal);
    $("#discount-row").hidden = discount <= 0;
    $("#pix-discount").textContent = `− ${money.format(discount)}`;
    $("#summary-freight").textContent =
      state.freight === null ? "A consultar" : money.format(state.freight);
    $("#freight-value").textContent =
      state.freight === null ? "A consultar" : money.format(state.freight);
    $("#checkout-total").textContent = money.format(
      subtotal - discount + (state.freight || 0),
    );
    $("#finish-order").disabled = count === 0;
  }
  function renderCustomerOptions() {
    const shoeSizes = Array.isArray(config.shoeSizes) ? config.shoeSizes : [];
    const colors = Array.isArray(config.colorOptions)
      ? config.colorOptions
      : [];
    $("#shoe-size").innerHTML =
      '<option value="">Selecione o tamanho</option>' +
      shoeSizes
        .map(
          (item) =>
            `<option value="${escapeAttr(item.br)}">BR ${escapeHtml(item.br)} · US ${escapeHtml(item.us)}</option>`,
        )
        .join("");
    $("#shoe-color").innerHTML =
      '<option value="">Selecione a cor</option>' +
      colors
        .map(
          (color) =>
            `<option value="${escapeAttr(color)}">${escapeHtml(color)}</option>`,
        )
        .join("") +
      '<option value="outra">Outra cor (consultar)</option>';
    $("#shoe-size").addEventListener("change", () => {
      state.shoeSize = $("#shoe-size").value;
      clearMessage();
      renderOrder();
    });
    $("#shoe-color").addEventListener("change", () => {
      state.shoeColor = $("#shoe-color").value;
      if (state.shoeColor !== "outra") state.customColor = "";
      $("#custom-color-field").hidden = state.shoeColor !== "outra";
      clearMessage();
      renderOrder();
    });
    $("#custom-color").addEventListener("input", () => {
      state.customColor = $("#custom-color").value;
      renderOrder();
    });
  }
  function chosenColor() {
    return state.shoeColor === "outra"
      ? state.customColor.trim()
      : state.shoeColor;
  }
  function showMessage(text) {
    $("#inline-message").textContent = text;
  }
  function clearMessage() {
    $("#inline-message").textContent = "";
  }
  function escapeHtml(value) {
    return String(value).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  }
  function escapeAttr(value) {
    return escapeHtml(value);
  }

  function getLocalParts(date) {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: config.timeZone,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(date);
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    return {
      day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
        map.weekday,
      ),
      minute: Number(map.hour) * 60 + Number(map.minute),
    };
  }
  function intervalsFor(day) {
    const intervals = config.hours?.[day];
    return Array.isArray(intervals)
      ? intervals.filter(
          (x) => /^\d{2}:\d{2}$/.test(x.open) && /^\d{2}:\d{2}$/.test(x.close),
        )
      : [];
  }
  function minuteOf(value) {
    const [h, m] = value.split(":").map(Number);
    return h * 60 + m;
  }
  function updateStoreStatus() {
    const configured = Object.values(config.hours || {}).some(
      (x) => Array.isArray(x) && x.length,
    );
    const stateText = $("#store-state"),
      hoursText = $("#store-hours"),
      status = $(".store-status");
    if (!configured) {
      stateText.textContent = "Horário a confirmar";
      hoursText.textContent = "Horários em atualização";
      status.classList.add("unknown");
      return;
    }
    const now = new Date(),
      local = getLocalParts(now);
    let isOpen = intervalsFor(local.day).some((x) => {
      const start = minuteOf(x.open),
        end = minuteOf(x.close);
      return end > start
        ? local.minute >= start && local.minute < end
        : local.minute >= start || local.minute < end;
    });
    if (!isOpen) {
      const yesterday = (local.day + 6) % 7;
      isOpen = intervalsFor(yesterday).some(
        (x) =>
          minuteOf(x.close) <= minuteOf(x.open) &&
          local.minute < minuteOf(x.close),
      );
    }
    stateText.textContent = isOpen ? "Aberta agora" : "Fechada agora";
    status.classList.toggle("closed", !isOpen);
    status.classList.remove("unknown");
    const today = intervalsFor(local.day);
    const scheduleLabel = today.length
      ? today.map((x) => `${x.open}–${x.close}`).join(" · ")
      : "Hoje não abrimos";
    hoursText.textContent = `${scheduleLabel} · sugestão`;
  }
  $("#reset-button").addEventListener("click", () =>
    $("#reset-dialog").showModal(),
  );
  $("#cancel-reset").addEventListener("click", () =>
    $("#reset-dialog").close(),
  );
  $("#confirm-reset").addEventListener("click", () => {
    state.sizeId = null;
    state.shoeSize = "";
    state.shoeColor = "";
    state.customColor = "";
    state.toppingIds = [];
    $("#shoe-size").value = "";
    $("#shoe-color").value = "";
    $("#custom-color").value = "";
    $("#custom-color-field").hidden = true;
    clearMessage();
    $("#reset-dialog").close();
    render();
  });
  $("#add-to-cart-button").addEventListener("click", () => {
    const product = safeSizes.find((x) => x.id === state.sizeId);
    const shoeSize = (config.shoeSizes || []).find(
      (x) => x.br === state.shoeSize,
    );
    if (!product || !shoeSize || !chosenColor()) return;
    const accessories = state.toppingIds
      .map((id) => safeToppings.find((x) => x.id === id))
      .filter(Boolean);
    state.cart.push({
      name: product.name,
      br: shoeSize.br,
      us: shoeSize.us,
      color: chosenColor(),
      accessories: accessories.map((x) => ({ name: x.name, price: x.price })),
      total: total(),
    });
    state.sizeId = null;
    state.shoeSize = "";
    state.shoeColor = "";
    state.customColor = "";
    state.toppingIds = [];
    $("#shoe-size").value = "";
    $("#shoe-color").value = "";
    $("#custom-color").value = "";
    $("#custom-color-field").hidden = true;
    render();
    showMessage("Tênis adicionado ao carrinho.");
  });
  document.querySelectorAll('input[name="payment"]').forEach((input) =>
    input.addEventListener("change", () => {
      state.payment = input.value;
      renderCart();
    }),
  );
  $("#customer-cep").addEventListener("input", (event) => {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 8);
    event.target.value =
      digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
  });
  $("#lookup-cep").addEventListener("click", async () => {
    const cep = $("#customer-cep").value.replace(/\D/g, "");
    const status = $("#cep-status");
    if (cep.length !== 8) {
      status.textContent = "Digite um CEP válido com 8 números.";
      return;
    }
    status.textContent = "Buscando endereço…";
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      if (!response.ok) throw new Error("Falha na consulta");
      const address = await response.json();
      if (address.erro) {
        status.textContent =
          "CEP não encontrado. Confira os números e tente novamente.";
        return;
      }
      $("#customer-street").value = address.logradouro || "";
      $("#customer-neighborhood").value = address.bairro || "";
      $("#customer-city").value = address.localidade || "";
      $("#customer-state").value = address.uf || "";
      status.textContent =
        "Endereço localizado. Complete número e complemento.";
      $("#freight-status").textContent =
        "CEP válido. A cotação automática ainda não está configurada.";
    } catch {
      status.textContent =
        "Não foi possível consultar agora. Você pode preencher o endereço manualmente.";
    }
  });
  $("#finish-order").addEventListener("click", () => {
    if (!state.cart.length) {
      $("#cep-status").textContent =
        "Adicione ao menos um produto ao carrinho.";
      return;
    }
    const cep = $("#customer-cep").value.replace(/\D/g, "");
    const address = {
      name: $("#customer-name").value.trim(),
      phone: $("#customer-phone").value.trim(),
      cep,
      street: $("#customer-street").value.trim(),
      number: $("#customer-number").value.trim(),
      complement: $("#customer-complement").value.trim(),
      neighborhood: $("#customer-neighborhood").value.trim(),
      city: $("#customer-city").value.trim(),
      uf: $("#customer-state").value.trim().toUpperCase(),
    };
    const missing =
      !address.name ||
      !address.phone ||
      cep.length !== 8 ||
      !address.street ||
      !address.number ||
      !address.neighborhood ||
      !address.city ||
      !address.uf ||
      !state.payment;
    if (missing) {
      $("#cep-status").textContent =
        "Preencha seus dados, endereço, CEP e forma de pagamento para continuar.";
      return;
    }
    state.pendingDemoOrderId = `PF-DEMO-${Date.now().toString().slice(-8)}`;
    state.demoAddress = `${address.city}/${address.uf} · CEP ${address.cep}`;
    const methodName = { pix: "Pix", card: "Cartão", boleto: "Boleto" }[state.payment];
    $("#payment-dialog-title").textContent = `Pagamento por ${methodName}`;
    $("#demo-payment-total").textContent = money.format(cartSubtotal() - pixDiscount());
    const pixMode = state.payment === "pix";
    const demoCode = `DEMO-NAO-PAGAR|${state.pendingDemoOrderId}|${Math.round((cartSubtotal() - pixDiscount()) * 100)}`;
    $(".qr-frame").hidden = !pixMode;
    $("#demo-code-label").hidden = !pixMode;
    $("#demo-pix-code").hidden = !pixMode;
    $("#demo-warning").textContent = pixMode
      ? "QR code fictício: não é um Pix válido e não transfere dinheiro."
      : "Esta etapa é apenas uma simulação. Nenhuma cobrança real será feita.";
    if (pixMode) {
      $("#demo-pix-code").textContent = demoCode;
      const qrContainer = $("#pix-qr");
      qrContainer.replaceChildren();
      if (typeof window.QRCode === "function") {
        new window.QRCode(qrContainer, {
          text: demoCode, width: 180, height: 180,
          colorDark: "#211b24", colorLight: "#ffffff",
          correctLevel: window.QRCode.CorrectLevel.H,
        });
      } else {
        $("#demo-pix-code").textContent = `Gerador de QR indisponível: ${demoCode}`;
      }
    }
    $("#payment-dialog").showModal();
  });
  $("#close-payment").addEventListener("click", () => $("#payment-dialog").close());
  $("#simulate-payment").addEventListener("click", () => {
    const paymentName = { pix: "Pix (simulação)", card: "Cartão (simulação)", boleto: "Boleto (simulação)" }[state.payment];
    $("#success-order-id").textContent = state.pendingDemoOrderId;
    $("#success-payment-id").textContent = `TX-DEMO-${Date.now().toString().slice(-10)}`;
    $("#success-payment").textContent = paymentName;
    $("#success-total").textContent = money.format(cartSubtotal() - pixDiscount());
    $("#success-date").textContent = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(new Date());
    $("#success-address").textContent = state.demoAddress;
    $("#delivery-date").textContent = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" }).format(addBusinessDays(new Date(), 15));
    $("#payment-dialog").close();
    $("#checkout-grid").hidden = true;
    $("#purchase-success").hidden = false;
    state.cart = [];
    renderCart();
    $("#purchase-success").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  $("#return-to-store").addEventListener("click", () => {
    $("#purchase-success").hidden = true;
    $("#checkout-grid").hidden = false;
    $("#cardapio").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#mobile-order-button").addEventListener("click", () =>
    $("#checkout").scrollIntoView({ behavior: "smooth", block: "start" }),
  );
  renderCustomerOptions();
  render();
  updateStoreStatus();
  window.setInterval(updateStoreStatus, 60000);
})();
