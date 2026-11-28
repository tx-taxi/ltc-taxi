# Footer assets only. The root Dockerfile remains the normal full build.
FROM azyfbztrruy9eoxscgum54ux:b65b102d1d20c8b19597c8c0f91938be4b44fa4b
USER root
COPY frontend/src/resources/urouter-footer.js /app/public/resources/urouter-footer.js
COPY frontend/src/resources/urouter/ /app/public/resources/urouter/
COPY deploy/urouter-footer/patch.cjs /tmp/patch-urouter-footer.cjs
RUN node /tmp/patch-urouter-footer.cjs /app/public ltc 22a4362d9760c10e && rm /tmp/patch-urouter-footer.cjs
USER node
