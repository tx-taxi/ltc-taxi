# Footer assets only. The root Dockerfile remains the normal full build.
FROM azyfbztrruy9eoxscgum54ux:06cee7cdf06fcab5f2b7218fb68467a0bc1e681d
USER root
COPY frontend/src/resources/urouter-footer.js /app/public/resources/urouter-footer.js
COPY frontend/src/resources/urouter/ /app/public/resources/urouter/
COPY deploy/urouter-footer/patch.cjs /tmp/patch-urouter-footer.cjs
RUN node /tmp/patch-urouter-footer.cjs /app/public ltc d8c9b510f63b27b7 && rm /tmp/patch-urouter-footer.cjs
USER node
