(() => {
  const states = {
    ready: {
      label: '初始态',
      title: '先把能量交给粒子',
      description: '粒子从外界获得能量，来到高能级。两条横线代表它的两个能级。图中横向位置用于排版，图中的高低才表示能量大小。',
      balance: '两级能量差为 ΔE = E₂ − E₁。',
      before: '无入射光子',
      after: '无出射光子',
    },
    emit: {
      label: '受激辐射',
      title: '高能级的粒子把能量交给光场',
      description: '频率合适的入射光可以促使粒子从高能级降到低能级。新产生的光子加入原来的光学模式，图中用两个向右的光子表示这个结果。',
      balance: '粒子失去 ΔE，光场增加一个能量为 hν 的光子。',
      before: '1 个入射光子',
      after: '2 个出射光子',
    },
    absorb: {
      label: '吸收',
      title: '低能级的粒子从光场拿走能量',
      description: '这次让粒子从低能级出发。频率合适的光可以被粒子吸收，使它升到高能级。图中画的是一次成功吸收的结果。',
      balance: '光场少了一个能量为 hν 的光子，粒子增加 ΔE。',
      before: '1 个入射光子',
      after: '无出射光子',
    },
  };

  for (const lab of document.querySelectorAll('[data-lab]')) {
    lab.classList.add('level-lab');
    lab.innerHTML = `
      <div class="level-lab-heading">
        <div>
          <h3 class="level-lab-title">能级跃迁实验台</h3>
          <p>选一种情形，观察粒子的能量与光子数怎样一起改变。</p>
        </div>
        <div class="level-lab-controls" role="group" aria-label="选择能级跃迁情形">
          ${Object.entries(states).map(([key, state]) => `
            <button type="button" data-transition="${key}" aria-pressed="false">${state.label}</button>
          `).join('')}
        </div>
      </div>
      <div class="level-lab-figure" aria-hidden="true">
        <div class="level-lab-plot">
          <span class="level-lab-yname">能量</span>
          <span class="level-lab-yaxis"></span>
          <span class="level-lab-rail level-lab-high"><span>高能级 <i>E₂</i></span></span>
          <span class="level-lab-rail level-lab-low"><span>低能级 <i>E₁</i></span></span>
          <span class="level-lab-gap"><i>ΔE</i></span>
          <span class="level-lab-arrow"></span>
          <span class="level-lab-origin"></span>
          <span class="level-lab-particle"></span>
          <div class="level-lab-signal level-lab-input"><span></span></div>
          <div class="level-lab-signal level-lab-output"><span></span><span></span></div>
        </div>
        <div class="level-lab-key">
          <span data-lab-before></span>
          <span class="level-lab-symbol"><b></b> 粒子所在能级</span>
          <span data-lab-after></span>
        </div>
      </div>
      <div class="level-lab-reading" role="status" aria-live="polite" aria-atomic="true">
        <p class="level-lab-observation"></p>
        <p class="level-lab-explanation"></p>
        <p class="level-lab-balance"></p>
        <span class="level-lab-sr level-lab-summary"></span>
      </div>
      <p class="level-lab-note">示意采用理想两能级模型。<i>h</i> 是普朗克常量，<i>ν</i> 是光的频率，发生跃迁时有 <i>hν</i> = <i>ΔE</i>。</p>
    `;

    const buttons = [...lab.querySelectorAll('[data-transition]')];
    function show(key) {
      const state = states[key];
      lab.dataset.state = key;
      for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button.dataset.transition === key));
      }
      lab.querySelector('[data-lab-before]').textContent = state.before;
      lab.querySelector('[data-lab-after]').textContent = state.after;
      lab.querySelector('.level-lab-observation').textContent = state.title;
      lab.querySelector('.level-lab-explanation').textContent = state.description;
      lab.querySelector('.level-lab-balance').textContent = state.balance;
      lab.querySelector('.level-lab-summary').textContent = `${state.before}，${state.after}。`;
    }

    for (const button of buttons) {
      button.addEventListener('click', () => show(button.dataset.transition));
    }
    show('ready');
  }
})();
