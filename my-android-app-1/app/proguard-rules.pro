# ProGuard rules for the app
# Add any specific rules for your app below

# Keep the main activity
-keep public class com.example.myapp.MainActivity {
    public <init>();
}

# Keep all public classes in the package
-keep public class com.example.myapp.** { *; }

# Keep all annotations
-keepattributes *Annotation*

# Keep the application class
-keep public class * extends android.app.Application {
    public <init>();
}

# Add any additional rules as needed for libraries or specific classes