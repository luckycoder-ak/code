#!/bin/bash
set -e

ANDROID_HOME=/opt/android-sdk
BUILD_TOOLS=$ANDROID_HOME/build-tools/34.0.0
PLATFORM=$ANDROID_HOME/platforms/android-34/android.jar

PROJECT_DIR=/workspace/steply
BUILD_DIR=$PROJECT_DIR/build
OUTPUT_DIR=$PROJECT_DIR/output

PACKAGE=com.steply.app

rm -rf $BUILD_DIR $OUTPUT_DIR
mkdir -p $BUILD_DIR/gen $BUILD_DIR/obj $BUILD_DIR/apk $BUILD_DIR/assets $OUTPUT_DIR

echo "=== 1. 准备 assets ==="
cp -r $PROJECT_DIR/app/src/main/assets/* $BUILD_DIR/assets/

echo "=== 2. 使用 aapt 打包（包含资源和 assets） ==="
$BUILD_TOOLS/aapt package -f -M $PROJECT_DIR/app/src/main/AndroidManifest.xml \
    -S $PROJECT_DIR/app/src/main/res \
    -A $BUILD_DIR/assets \
    -I $PLATFORM \
    -J $BUILD_DIR/gen \
    -F $BUILD_DIR/apk/steply-unsigned.apk \
    --version-code 1 \
    --version-name "1.0.0"

echo "=== 3. 编译 Java 代码 ==="
find $PROJECT_DIR/app/src/main/java -name "*.java" > $BUILD_DIR/java_sources.txt

javac --release 8 \
    -cp $PLATFORM \
    -sourcepath "$PROJECT_DIR/app/src/main/java:$BUILD_DIR/gen" \
    -d $BUILD_DIR/obj \
    @$BUILD_DIR/java_sources.txt \
    $BUILD_DIR/gen/R.java 2>&1 || true

echo "=== 4. 转换为 DEX ==="
$BUILD_TOOLS/d8 \
    --output $BUILD_DIR/apk \
    --lib $PLATFORM \
    $(find $BUILD_DIR/obj -name "*.class")

echo "=== 5. 添加 dex 到 APK ==="
cd $BUILD_DIR/apk
$BUILD_TOOLS/aapt add steply-unsigned.apk classes.dex

echo "=== 6. 对齐 ==="
$BUILD_TOOLS/zipalign -f 4 steply-unsigned.apk steply-aligned.apk

echo "=== 7. 生成 debug 密钥并签名 ==="
if [ ! -f $OUTPUT_DIR/debug.keystore ]; then
    keytool -genkeypair -v \
        -keystore $OUTPUT_DIR/debug.keystore \
        -alias androiddebugkey \
        -keyalg RSA \
        -keysize 2048 \
        -validity 10000 \
        -storepass android \
        -keypass android \
        -dname "CN=Debug, OU=Debug, O=Debug, L=Debug, ST=Debug, C=CN"
fi

$BUILD_TOOLS/apksigner sign \
    --ks $OUTPUT_DIR/debug.keystore \
    --ks-key-alias androiddebugkey \
    --ks-pass pass:android \
    --key-pass pass:android \
    --out $OUTPUT_DIR/steply-debug.apk \
    steply-aligned.apk

echo ""
echo "=== 完成 ==="
echo "APK: $OUTPUT_DIR/steply-debug.apk"
ls -la $OUTPUT_DIR/

echo ""
echo "=== APK 内容 ==="
$BUILD_TOOLS/aapt list $OUTPUT_DIR/steply-debug.apk
