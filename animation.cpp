#include <emscripten/emscripten.h>
#include <cmath>

// Small deterministic particle-motion engine for the portfolio canvas.
extern "C" {

EMSCRIPTEN_KEEPALIVE
float particle_x(float t, int i, int count) {
    const float tau = 6.28318530718f;
    const float phase = t * (0.00018f + (i % 7) * 0.000013f)
                      + tau * static_cast<float>(i) / static_cast<float>(count > 0 ? count : 1);
    return std::sin(phase);
}

EMSCRIPTEN_KEEPALIVE
float particle_y(float t, int i, int count) {
    return particle_x(t + 1700.0f + static_cast<float>(i) * 37.0f, i + 11, count);
}

EMSCRIPTEN_KEEPALIVE
int engine_version() {
    return 1;
}

}
