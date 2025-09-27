// Assumes jQuery is available. Adjust selectors as per your theme.

(function() {
  // Configuration - replace with your actual values
  const MSG91_WIDGET_ID = "356979703250363635333330";
  const MSG91_TOKEN = "{token}";
  const MSG91_AUTHKEY = "{Your MSG91 AuthKey}";

  // Helper to get customer phone number (customize as needed)
  function getCustomerPhone() {
    // Try to get from cart attributes or customer object
    // Replace with your logic to get the phone number
    return window.customer && window.customer.phone ? window.customer.phone : '';
  }

  // Show error message
  function showOtpError(msg) {
    let $msg = $('#msg91-otp-error');
    if ($msg.length === 0) {
      $msg = $('<div id="msg91-otp-error" style="color:red;margin:10px 0;"></div>').insertBefore('#checkout');
    }
    $msg.text(msg);
  }

  // Remove error message
  function clearOtpError() {
    $('#msg91-otp-error').remove();
  }

  // Show OTP widget
  function showOtpWidget(onSuccess, onFailure) {
    // Remove any previous widget
    $('#msg91-otp-widget-container').remove();

    // Create container
    const $container = $('<div id="msg91-otp-widget-container"></div>');
    $('body').append($container);

    // MSG91 config
    window.configuration = {
      widgetId: MSG91_WIDGET_ID,
      tokenAuth: MSG91_TOKEN,
      identifier: getCustomerPhone(),
      exposeMethods: true,
      success: function(data) {
        // data.accessToken contains the JWT
        onSuccess(data.accessToken);
      },
      failure: function(error) {
        onFailure(error);
      },
      OTP: ""
    };

    // Load MSG91 widget script
    if (!document.getElementById('msg91-otp-script')) {
      const script = document.createElement('script');
      script.id = 'msg91-otp-script';
      script.type = 'text/javascript';
      script.src = 'https://verify.msg91.com/otp-provider.js';
      script.onload = function() {
        if (typeof initSendOTP === 'function') {
          initSendOTP(window.configuration);
        }
      };
      document.body.appendChild(script);
    } else {
      if (typeof initSendOTP === 'function') {
        initSendOTP(window.configuration);
      }
    }
  }

  // Server-side verification
  function verifyAccessToken(accessToken, onSuccess, onFailure) {
    fetch('https://control.msg91.com/api/v5/widget/verifyAccessToken', {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        "authkey": MSG91_AUTHKEY,
        "access-token": accessToken
      })
    })
    .then(res => res.json())
    .then(json => {
      if (json && json.type === 'success') {
        onSuccess();
      } else {
        onFailure(json);
      }
    })
    .catch(onFailure);
  }

  // Main logic: intercept COD selection and checkout
  function setupCodOtpFlow() {
    // Adjust selector for your COD payment option
    const codSelector = 'input[name="payment_method"][value="cod"]'; // Example, adjust as needed
    const checkoutBtnSelector = '#checkout'; // Adjust as needed

    let otpVerified = false;

    // Listen for COD selection
    $(document).on('change', codSelector, function() {
      if ($(this).is(':checked')) {
        otpVerified = false;
        clearOtpError();
      }
    });

    // Intercept checkout button
    $(document).on('click', checkoutBtnSelector, function(e) {
      const isCod = $(codSelector).is(':checked');
      if (isCod && !otpVerified) {
        e.preventDefault();
        clearOtpError();
        showOtpWidget(
          function(accessToken) {
            // On OTP success, verify server-side
            verifyAccessToken(accessToken, function() {
              otpVerified = true;
              clearOtpError();
              window.location.href = '/checkout'; // Redirect to checkout
            }, function() {
              showOtpError("OTP verification failed. If you don't receive an OTP call then please choose a different payment method.");
            });
          },
          function() {
            showOtpError("OTP verification failed. If you don't receive an OTP call then please choose a different payment method.");
          }
        );
      }
    });
  }

  // Initialize on DOM ready
  $(document).ready(setupCodOtpFlow);
})();
